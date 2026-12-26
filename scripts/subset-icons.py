#!/usr/bin/env python3
"""
subset-icons.py — 将 RemixIcon 字体裁剪到项目实际用到的图标，
并生成：
  - public/fonts/remixicon.css   极简样式（外部引用，兼容旧链接）
  - public/fonts/remixicon.woff2 子集字体
  - src/lib/icon-font.ts         内联版本（data URI），layout.tsx 实际使用

解决 GitHub Pages 在 CN 环境下 icon 字体（189KB woff2 + 157KB css）
加载慢/不显示的问题。

用法：
  python3 scripts/subset-icons.py                                   # 仅用现有子集字体刷新
  REMIX_FULL_FONT=/path/remixicon-full.woff2 python3 scripts/subset-icons.py  # 重新裁剪字体

注意：码点表来自 RemixIcon v4.9.0 官方 css，新增图标时需同步更新 ICON_CODEPOINTS。
"""
import base64
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "public/fonts/remixicon.woff2"
OUT_FONT = ROOT / "public/fonts/remixicon.woff2"
OUT_CSS = ROOT / "public/fonts/remixicon.css"
OUT_TS = ROOT / "src/lib/icon-font.ts"

# RemixIcon v4.9.0 码点（class -> 码点），仅含项目用到的图标
ICON_CODEPOINTS = {
    'ri-android-fill': 0xEA35,
    'ri-apple-fill': 0xEA3F,
    'ri-apps-2-line': 0xEA42,
    'ri-arrow-down-line': 0xEA4C,
    'ri-arrow-left-s-line': 0xEA64,
    'ri-arrow-right-line': 0xEA6C,
    'ri-arrow-right-s-line': 0xEA6E,
    'ri-book-open-line': 0xEADB,
    'ri-book-read-line': 0xEADD,
    'ri-box-3-line': 0xF2F5,
    'ri-briefcase-line': 0xEAF5,
    'ri-calendar-line': 0xEB27,
    'ri-download-2-line': 0xEC54,
    'ri-external-link-line': 0xECAF,
    'ri-eye-line': 0xECB5,
    'ri-fire-line': 0xED33,
    'ri-github-fill': 0xEDCA,
    'ri-github-line': 0xEDCB,
    'ri-global-line': 0xEDCF,
    'ri-graduation-cap-line': 0xF333,
    'ri-heart-line': 0xEE0F,
    'ri-home-5-line': 0xEE1F,
    'ri-mail-fill': 0xEEF3,
    'ri-map-pin-line': 0xEF14,
    'ri-menu-line': 0xEF3E,
    'ri-quill-pen-line': 0xF04A,
    'ri-rss-fill': 0xF09E,
    'ri-server-line': 0xF0E0,
    'ri-store-2-line': 0xF1A5,
    'ri-target-line': 0xF63A,
    'ri-twitter-x-fill': 0xF3E5,
    'ri-ubuntu-fill': 0xF240,
    'ri-user-heart-line': 0xF263,
    'ri-user-line': 0xF264,
    'ri-windows-fill': 0xF2C7,
}

used = sorted(ICON_CODEPOINTS)
codepoints = sorted(ICON_CODEPOINTS.values())

# 1) 可选：裁剪字体（需要提供完整 remixicon.woff2）
full_font = os.environ.get("REMIX_FULL_FONT")
if full_font:
    unicodes = ",".join(f"U+{cp:04X}" for cp in codepoints)
    print("==> 裁剪字体：", len(used), "个图标 /", len(codepoints), "个码点")
    cmd = [
        sys.executable, "-m", "fontTools.subset", full_font,
        "--unicodes=" + unicodes,
        "--output-file=" + str(OUT_FONT),
        "--flavor=woff2",
        "--no-hinting",
        "--desubroutinize",
        "--layout-features=*",
    ]
    subprocess.run(cmd, check=True)
else:
    print("==> 跳过字体裁剪（未提供 REMIX_FULL_FONT，保留现有 remixicon.woff2）")

selector_rule = """[class^="ri-"], [class*=" ri-"] {
  font-family: remixicon !important;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
"""
rules = [f".{c}:before {{ content: \"\\{ICON_CODEPOINTS[c]:04X}\"; }}" for c in used]

# 2) 外部 css（文件字体）
file_fontface = '@font-face {\n  font-family: "remixicon";\n  src: url("remixicon.woff2") format("woff2");\n  font-display: swap;\n  font-weight: normal;\n  font-style: normal;\n}\n'
OUT_CSS.write_text(selector_rule + "\n" + file_fontface + "\n" + "\n".join(rules) + "\n", encoding="utf-8")

# 3) 内联 css（data URI 字体），layout.tsx 实际使用
b64 = base64.b64encode(OUT_FONT.read_bytes()).decode()
inline_fontface = (
    f'@font-face {{ font-family: "remixicon"; src: url("data:font/woff2;base64,{b64}") '
    'format("woff2"); font-display: swap; font-weight: normal; font-style: normal; }\n'
)
inline_css = selector_rule + "\n" + inline_fontface + "\n" + "\n".join(rules) + "\n"
OUT_TS.write_text(
    "// 自动生成：由 scripts/subset-icons.py 产出（内联 RemixIcon 子集字体，避免外部请求）\n"
    "export const iconFontCss = " + repr(inline_css) + ";\n",
    encoding="utf-8",
)

# 4) 清理不再引用的旧格式字体
for ext in ("woff", "ttf", "svg", "eot"):
    f = ROOT / f"public/fonts/remixicon.{ext}"
    if f.exists():
        f.unlink()

print("==> 完成：remixicon.woff2 / remixicon.css / src/lib/icon-font.ts 已更新，图标数：", len(used))
