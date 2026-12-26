#!/usr/bin/env python3
"""构建期字体裁剪：把站点实际用到的字符打包成少量自托管 WOFF2。

背景：
- @fontsource 的中文字体按 unicode-range 拆成 ~100 个分片，浏览器遇到一个
  汉字就可能下载整片（30~90 KB）。旧方案首屏最多会产生 50+ 个字体请求，
  在 GitHub Pages 国内链路不稳定时会把请求队列拖到几十秒。
- 现在只保留实际用到的字体：
    Inter          400/500/600/700（Latin，直接取现成单文件）
    Ma Shan Zheng  400（只含项目标题/404 用到的字，单文件）
    Noto Sans SC   400/700（系统中文缺失时的后备；500/600 由浏览器就近映射）
  每个字体/字重裁剪并合并成 1 个 WOFF2，CSS 也由本脚本生成并随主 CSS 内联。

依赖：Python 3 + fonttools + brotli（字体源来自 node_modules/@fontsource）。
用法：python3 scripts/build-fonts.py
"""

from __future__ import annotations

import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "fonts"
OUT_CSS = ROOT / "src" / "app" / "fonts.generated.css"

try:
    from fontTools.merge import Merger
    from fontTools.subset import Options, Subsetter
    from fontTools.ttLib import TTFont
except ImportError as exc:  # pragma: no cover - 环境缺依赖时直接提示
    sys.exit(f"需要 Python 字体工具：pip install fonttools brotli（{exc}）")

# 只清理旧字体产物，保留 scripts/subset-icons.py 维护的 remixicon.*
LEGACY_CSS = (
    "inter.css",
    "ma-shan-zheng.css",
    "noto-sans-sc.css",
    "noto-serif-sc.css",
    "zcool-xiaowei.css",
)


def collect_used_characters() -> set[str]:
    """收集源码与内容里会渲染到页面的字符（去掉注释避免误伤体积）。"""
    chars: set[str] = set()

    for path in (ROOT / "content").rglob("*"):
        if path.is_file() and path.suffix in {".md", ".mdx", ".markdown"}:
            chars.update(path.read_text(encoding="utf-8", errors="ignore"))

    for path in (ROOT / "src").rglob("*"):
        if not path.is_file() or path.suffix not in {".ts", ".tsx", ".css"}:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        text = re.sub(r"/\*[\s\S]*?\*/", "", text)
        text = re.sub(r"(?m)^\s*//.*$", "", text)
        chars.update(text)

    # ASCII 可打印字符 + 常见中英文标点/符号（动态计数、复制粘贴等场景）
    chars.update(chr(i) for i in range(0x20, 0x7F))
    chars.update("　、。〃〄々〆〇〈〉《》「」『』【】〒〓〔〕〖〗〘〙〚〛〜〝〞〟–—…•·“”‘’‛©®™°±×÷≈≠≤≥∞←→↑↓↔⇄€£¥￥")
    for start, end in ((0x00A0, 0x00FF), (0x2000, 0x206F), (0x3000, 0x303F), (0xFF00, 0xFFEF)):
        chars.update(chr(i) for i in range(start, end + 1))

    return {c for c in chars if c not in "\n\r\t"}


def collect_calligraphy_characters() -> set[str]:
    """书法体（Ma Shan Zheng）只用在项目标题、“相关项目”和 404，按需裁剪。"""
    chars: set[str] = set("相关项目墨404")
    for path in (ROOT / "content" / "projects").rglob("*.md"):
        if not path.is_file():
            continue
        for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
            match = re.match(r"^\s*title:\s*(.+?)\s*$", line)
            if match:
                value = match.group(1).strip().strip("\"'")
                chars.update(value)

    chars.update(chr(i) for i in range(0x20, 0x7F))
    chars.update("　、。〃々〈〉《》「」『』【】〔〕–—…•·“”‘’©®™°±×÷≤≥←→↑↓€£¥￥")
    return {c for c in chars if c not in "\n\r\t"}


def parse_unicode_range(value: str) -> list[tuple[int, int]]:
    ranges: list[tuple[int, int]] = []
    for part in value.split(","):
        part = part.strip()
        if not part:
            continue
        if part.startswith("U+"):
            part = part[2:]
        if "-" in part:
            lo, hi = part.split("-", 1)
            ranges.append((int(lo, 16), int(hi, 16)))
        else:
            code = int(part, 16)
            ranges.append((code, code))
    return ranges


def select_source_files(css_path: Path, weight: int, characters: set[str]) -> list[Path]:
    """按 @fontsource CSS 的 unicode-range 选真正需要的分片，避免合并全部 100 片。"""
    css_text = css_path.read_text(encoding="utf-8", errors="ignore")
    needed: set[str] = set()
    for block in re.findall(r"@font-face\s*\{([^}]+)\}", css_text):
        weight_match = re.search(r"font-weight:\s*(\d+)", block)
        if weight_match and int(weight_match.group(1)) != weight:
            continue
        range_match = re.search(r"unicode-range:\s*([^;]+);", block)
        url_match = re.search(r"url\(\.\/files\/([^)]+)\)", block)
        if not range_match or not url_match:
            continue
        filename = url_match.group(1)
        ranges = parse_unicode_range(range_match.group(1))
        for char in characters:
            cp = ord(char)
            if any(lo <= cp <= hi for lo, hi in ranges):
                needed.add(filename)
                break

    if not needed:
        raise RuntimeError(f"{css_path} 没有匹配到任何字符，字体配置可能已损坏")

    files_dir = css_path.parent / "files"
    files = sorted(files_dir / name for name in needed)
    missing = [str(path) for path in files if not path.is_file()]
    if missing:
        raise RuntimeError(f"字体分片缺失：{missing[:5]}")
    return files


def build_woff2(css_path: Path, weight: int, characters: set[str], destination: Path) -> int:
    """把选中的分片合并后裁剪成单文件 WOFF2，返回字节数。"""
    source_files = select_source_files(css_path, weight, characters)
    # Merger 会把 head.created/modified 写成当前时间，先记下源字体时间戳以保持可复现
    source_head = TTFont(str(source_files[0]))["head"]
    created, modified = source_head.created, source_head.modified
    merged = Merger().merge([str(path) for path in source_files])

    options = Options()
    options.flavor = "woff2"
    options.desubroutinize = True
    subsetter = Subsetter(options=options)
    subsetter.populate(unicodes=[ord(ch) for ch in characters])
    subsetter.subset(merged)

    # 固定为源字体时间戳，避免每次构建 WOFF2 哈希都变化（否则发布会反复提交二进制）
    merged["head"].created = created
    merged["head"].modified = modified
    merged.recalcTimestamp = False
    merged.flavor = "woff2"
    merged.save(str(destination))
    return destination.stat().st_size


def copy_inter(weight: int) -> int:
    source = ROOT / "node_modules" / "@fontsource" / "inter" / "files" / f"inter-latin-{weight}-normal.woff2"
    if not source.is_file():
        raise RuntimeError(f"找不到 Inter 字体：{source}")
    destination = OUT_DIR / f"inter-{weight}.woff2"
    shutil.copyfile(source, destination)
    return destination.stat().st_size


def write_css(entries: list[tuple[str, str, int]]) -> None:
    """生成仅含少量 @font-face 的 CSS（不写 unicode-range：每字重只留一个文件）。"""
    lines = [
        "/* 由 scripts/build-fonts.py 自动生成，请勿手工编辑。 */",
        "/* 站点只用到的字体子集：减少请求数，避免 @fontsource 分片爆炸。 */",
    ]
    for family, name, weight in entries:
        lines.append(
            "@font-face { "
            f"font-family: '{family}'; font-style: normal; font-display: swap; "
            f"font-weight: {weight}; src: url('/fonts/{name}') format('woff2'); "
            "}"
        )
    OUT_CSS.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    characters = collect_used_characters()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    for css_name in LEGACY_CSS:
        legacy = OUT_DIR / css_name
        if legacy.exists():
            legacy.unlink()
    shutil.rmtree(OUT_DIR / "files", ignore_errors=True)
    # 清掉上次生成的多余字重文件（保留脚本 subset-icons 维护的 remixicon.woff2）
    for stale in OUT_DIR.glob("*.woff2"):
        if stale.name != "remixicon.woff2":
            stale.unlink()

    entries: list[tuple[str, str, int]] = []
    total_bytes = 0
    cjk_count = sum(1 for c in characters if 0x4E00 <= ord(c) <= 0x9FFF)
    print(f"按站点实际用字生成字体（目标字符 {len(characters)} 个，其中汉字 {cjk_count} 个）", flush=True)

    for weight in (400, 500, 600, 700):
        name = f"inter-{weight}.woff2"
        size = copy_inter(weight)
        total_bytes += size
        entries.append(("Inter", name, weight))
        print(f"  Inter {weight}: {size / 1024:.1f} KB（复用现成 Latin 单文件）", flush=True)

    calligraphy_chars = collect_calligraphy_characters()
    for package, family, weights, target_chars in (
        ("ma-shan-zheng", "Ma Shan Zheng", (400,), calligraphy_chars),
        ("noto-sans-sc", "Noto Sans SC", (400, 700), characters),
    ):
        package_dir = ROOT / "node_modules" / "@fontsource" / package
        for weight in weights:
            name = f"{package}-{weight}.woff2"
            size = build_woff2(package_dir / f"{weight}.css", weight, target_chars, OUT_DIR / name)
            total_bytes += size
            entries.append((family, name, weight))
            print(f"  {family} {weight}: {size / 1024:.1f} KB（合并并裁剪为单文件）", flush=True)

    write_css(entries)
    print(
        f"字体构建完成：{len(entries)} 个 WOFF2，共 {total_bytes / 1024 / 1024:.2f} MB；"
        f"CSS 已写入 {OUT_CSS.relative_to(ROOT)}",
        flush=True,
    )


if __name__ == "__main__":
    main()
