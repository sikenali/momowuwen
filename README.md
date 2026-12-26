# 墨墨梧文 (Momowuwen)

中国水墨风的个人博客与作品集网站，基于 Next.js 15 静态导出，部署在 GitHub Pages（前置 Cloudflare 代理）。

线上地址：https://www.10012049.xyz

## 技术栈

- **框架**：Next.js 15 (App Router)，`output: 'export'` 纯静态导出
- **样式**：Tailwind CSS v4 + 自定义水墨主题
- **内容管理**：Markdown 文件 + Velite 编译（构建期生成类型与数据）
- **Markdown 渲染**：react-markdown + remark-gfm + rehype-pretty-code
- **字体 / 图标**：自托管 WOFF2 子集 + RemixIcon 内联（`public/fonts/`）
- **部署**：GitHub Pages 静态托管 + Cloudflare 代理；`out/` 推送到独立部署仓库

## 功能

- **博客**：Markdown 驱动的文章列表与详情（`/blog`），支持标签、分类、封面、草稿、RSS（`/rss.xml`）
- **项目**：作品集列表与详情（`/projects`），系列标签就地切换
- **产品中心**：产品列表与详情（`/products`），产品标签就地切换，各平台下载卡片
- **下载卡片**：按平台分组（Windows / macOS / Linux / Android / LPK），多变体并排（如 macOS ARM64 / AMD64），链接到 GitHub Releases
- **其他**：关于页、阅读计数（localStorage）

## 如何发布（项目、产品、博客）

当前没有后台 CMS，直接编辑 `content/` 下的 Markdown 文件：

| 目录 | 内容 | 页面 |
|------|------|------|
| `content/posts/` | 博客文章 | `/blog/<slug>` |
| `content/projects/` | 项目介绍 | `/projects/<slug>` |
| `content/products/` | 产品介绍 | `/products/<slug>` |

编辑完成后运行一键发布脚本：

```bash
npm run publish:site -- "发一篇 xxx"
```

脚本会构建 `out/`、校验 `.nojekyll` / `CNAME`、推送到部署仓库 `sikenali/sikenali.github.io`（线上实际生效），并提交推送源码仓库。

> 注意：脚本会对源码仓库执行 `git add -A`，发布前请确认工作区没有不想提交的本地文件。

## 许可

[MIT License](LICENSE)
