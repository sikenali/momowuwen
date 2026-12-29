#!/usr/bin/env bash
# 新建一篇博客文章（墨墨梧文 momowuwen）
#
# 约定：
#   1. 封面：每篇默认复制一份 cover-default.svg 到
#      public/images/posts/<日期>/<slug>/cover.svg，frontmatter 的 cover 指向它。
#      想换封面：直接覆盖这个 cover.svg 文件即可（路径不变），或改 cover 指向其它图。
#   2. 正文图：图随文走（方式B）——把图放到 content/posts/<日期>/<slug>/ 下，
#      正文里用相对路径 ![alt](./<slug>/xxx.jpg) 引用；velite 构建时自动拷到
#      public/static/ 并重写为 /static/xxx-<hash>.<ext>。
#   3. 连续放 2+ 张图会自动并排（2 张→2 列、3 张→3 列、≥3 张按 3 列换行）。
#   4. 新文章默认 draft: true，写完改 false 才会上线。
#
# 用法：./scripts/new-post.sh <slug> [标题]
# 示例：./scripts/new-post.sh my-new-post 我的新文章
set -euo pipefail

slug="${1:-}"
title="${2:-$slug}"
date_str="$(date +%Y-%m-%d)"

if [[ -z "$slug" ]]; then
  echo "用法: ./scripts/new-post.sh <slug> [标题]"
  echo "示例: ./scripts/new-post.sh my-new-post 我的新文章"
  exit 1
fi

dir="content/posts/$date_str"
img_dir="$dir/$slug"                     # 正文图（随文走）
md="$dir/$slug.md"
cover_dir="public/images/posts/$date_str/$slug"
cover_svg="$cover_dir/cover.svg"

if [[ -e "$md" ]]; then
  echo "已存在: $md，跳过（未改动）"
  exit 1
fi

mkdir -p "$img_dir" "$cover_dir"
cp public/images/cover-default.svg "$cover_svg"

cat > "$md" <<EOF
---
title: $title
date: $date_str
publishAt: "${date_str}T00:00:00+08:00"
description: ""
tags: []
category: 随笔
cover: /images/posts/$date_str/$slug/cover.svg
draft: true
slug: $slug
---

在这里开始写正文。

> 插入图片：把图放到本目录 $slug/ 下，正文里用相对路径引用，例如
> \`![示例图](./$slug/图片.jpg)\`（等图片放好再写这一行，避免构建报错）。
> 连续放多张会自动并排（2 张→2 列、3 张→3 列、≥3 张按 3 列换行）。
EOF

echo "✅ 已创建: $md"
echo "  封面: $cover_svg（默认复制自 cover-default.svg，覆盖该文件即可换封面）"
echo "  正文图目录: $img_dir/（图放这里，正文用 ./$slug/xxx 相对引用）"
echo "  草稿: draft: true（写完改 false 发布）"
