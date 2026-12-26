#!/usr/bin/env python3
"""草稿定时发布脚本（仅用标准库）。

扫描 content/posts/**/*.md，找出「draft: true 且 publishAt 已到当前时间」的文章。

用法:
  python3 scripts/scheduled-publish.py            # 仅检查：打印到期 slug，有则 exit 0，无则 exit 1
  python3 scripts/scheduled-publish.py --apply    # 检查并把到期文章的 draft 改为 false

publishAt 为带时区的 ISO 时间字符串，例如 "2027-01-29T00:00:00+08:00"。
"""
import glob
import os
import re
import sys
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GLOB = os.path.join(ROOT, "content", "posts", "**", "*.md")
SITEMAP = os.path.join(ROOT, "public", "sitemap.xml")
SITE_BASE = "https://www.10012049.xyz"


def parse_frontmatter(path):
    """返回 frontmatter 的 {key: value} 字典（值去掉引号）。"""
    with open(path, encoding="utf-8") as f:
        text = f.read()
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    if not m:
        return {}
    fm = {}
    for line in m.group(1).splitlines():
        mm = re.match(r"^([A-Za-z0-9_]+):\s*(.*)$", line)
        if mm:
            fm[mm.group(1)] = mm.group(2).strip().strip('"').strip("'")
    return fm


def is_due(fm):
    if fm.get("draft", "").strip().lower() != "true":
        return False
    pub = fm.get("publishAt")
    if not pub:
        return False
    try:
        target = datetime.fromisoformat(pub)
        if target.tzinfo is None:
            target = target.replace(tzinfo=timezone.utc)
    except ValueError:
        return False
    return datetime.now(timezone.utc) >= target.astimezone(timezone.utc)


def ensure_sitemap(slugs):
    """把已发布博客的 URL 补进 public/sitemap.xml（已存在则跳过）。"""
    if not slugs:
        return
    with open(SITEMAP, encoding="utf-8") as f:
        text = f.read()
    existing = set(re.findall(r"<loc>([^<]+)</loc>", text))
    new_blocks = []
    for slug in slugs:
        loc = f"{SITE_BASE}/blog/{slug}"
        if loc in existing:
            continue
        new_blocks.append(f"  <url>\n    <loc>{loc}</loc>\n    <priority>0.6</priority>\n  </url>")
    if not new_blocks:
        return
    lines = text.splitlines()
    idx = next((i for i, ln in enumerate(lines) if ln.strip() == "</urlset>"), None)
    if idx is None:
        return
    lines.insert(idx, "\n".join(new_blocks))
    with open(SITEMAP, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


def main():
    apply = "--apply" in sys.argv
    due = []
    for p in glob.glob(GLOB, recursive=True):
        fm = parse_frontmatter(p)
        if is_due(fm):
            due.append((p, fm.get("slug", "")))

    if apply and due:
        for path, _ in due:
            with open(path, encoding="utf-8") as f:
                text = f.read()
            # 只翻转 frontmatter 里的 draft: true
            new = re.sub(r"^(\s*draft\s*:\s*)true\s*$", r"\1false", text, count=1, flags=re.M)
            if new != text:
                with open(path, "w", encoding="utf-8") as f:
                    f.write(new)
        ensure_sitemap([s for _, s in due if s])

    for path, slug in due:
        print("due:", os.path.basename(path), "slug:", slug)
    sys.exit(0 if due else 1)


if __name__ == "__main__":
    main()
