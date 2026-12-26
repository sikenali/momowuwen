#!/bin/bash
set -euo pipefail

# ============================================================
# publish.sh — 构建静态产物并发布到 GitHub Pages
#
# 双仓库流程：
#   momowuwen          = 源码仓库（内容唯一真源，content/）
#   sikenali.github.io = 部署仓库（out/ 静态产物，线上实际由它提供）
#
# 用法：
#   ./scripts/publish.sh "发一篇 xxx"          # 构建 + 推部署仓库 + 推源码
#   ./scripts/publish.sh                       # 使用默认提交说明
#   npm run publish:site -- "发一篇 xxx"       # 同上（npm 入口）
#   DEPLOY_DIR=/path ./scripts/publish.sh ...  # 自定义部署仓库工作副本路径
#   ./scripts/publish.sh --help                # 查看帮助
#
# 说明：
#   - 部署仓库使用本地缓存副本（默认 /tmp/momowuwen-pages-repo），
#     首次自动 clone，之后 fetch+reset 复用，避免每次全量下载。
#   - 若没有内容/构建变更，对应仓库会自动跳过推送。
#   - 源码仓库会执行 git add -A，请确认没有不想提交的本地文件。
# ============================================================

usage() {
  cat <<'EOF'
用法:
  ./scripts/publish.sh ["提交说明"]
  npm run publish:site -- ["提交说明"]

环境变量:
  DEPLOY_DIR  部署仓库工作副本路径（默认: /tmp/momowuwen-pages-repo）

流程:
  1. npm run build 生成 out/
  2. 更新部署仓库工作副本（默认缓存于 /tmp/momowuwen-pages-repo）
  3. 用 out/ 覆盖部署仓库内容并推送到 sikenali/sikenali.github.io
  4. 提交并推送源码仓库 sikenali/momowuwen
EOF
}

case "${1:-}" in
  -h|--help)
    usage
    exit 0
    ;;
esac

if [ "$#" -gt 1 ]; then
  echo "!! 错误: 提交说明只能传一个参数（含空格请加引号）" >&2
  usage >&2
  exit 1
fi

MSG="${1:-publish: static site update}"
DEPLOY_REPO="https://github.com/sikenali/sikenali.github.io.git"
DEPLOY_DIR="${DEPLOY_DIR:-/tmp/momowuwen-pages-repo}"
SOURCE_DIR="$(cd "$(dirname "$0")/.." && pwd)"

cd "$SOURCE_DIR"

echo "==> [1/4] 构建静态产物 (out/)"
npm run build

if [ ! -f out/.nojekyll ]; then
  echo "!! 错误: out/.nojekyll 缺失" >&2
  echo "   GitHub Pages 默认跑 Jekyll，会把 _next/ 目录剥离，导致页面无样式。" >&2
  echo "   请确认 public/.nojekyll 存在后重新构建。" >&2
  exit 1
fi

if [ ! -f out/CNAME ]; then
  echo "!! 错误: out/CNAME 缺失，自定义域名 www.10012049.xyz 将无法生效。" >&2
  echo "   请确认 public/CNAME 存在后重新构建。" >&2
  exit 1
fi

echo "==> [2/4] 准备部署仓库工作副本 ($DEPLOY_DIR)"
if [ -d "$DEPLOY_DIR/.git" ]; then
  git -C "$DEPLOY_DIR" fetch -q origin main
  git -C "$DEPLOY_DIR" reset -q --hard origin/main
  git -C "$DEPLOY_DIR" clean -q -fd
else
  rm -rf "$DEPLOY_DIR"
  git clone -q --depth 1 --branch main "$DEPLOY_REPO" "$DEPLOY_DIR"
fi

echo "==> [3/4] 同步 out/ 到部署仓库并推送"
# 清空部署仓库内容（保留 .git，并一并清理旧的隐藏文件）
find "$DEPLOY_DIR" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a out/. "$DEPLOY_DIR"/
git -C "$DEPLOY_DIR" add -A
if git -C "$DEPLOY_DIR" diff --cached --quiet; then
  echo "    (部署产物无变更，跳过)"
else
  git -C "$DEPLOY_DIR" commit -q -m "$MSG"
  git -C "$DEPLOY_DIR" push -q origin main
  echo "    ✅ 已推送 sikenali.github.io（线上生效）"
fi

echo "==> [4/4] 提交源码仓库 (momowuwen)"
git add -A
if git diff --cached --quiet; then
  echo "    (源码无变更，跳过)"
else
  git commit -q -m "$MSG"
  git push -q origin main
  echo "    ✅ 已推送 momowuwen"
fi

echo "完成 ✅  线上地址: https://www.10012049.xyz"
