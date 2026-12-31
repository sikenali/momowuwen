---
title: 懒猫微锶
date: 2026-12-26
slug: app-lzc2vsdx
tagline: 自然语言或图片一键生成可编辑 Visio 图表
version: ''
description: 输入需求文本或上传图片，自动识别并生成可编辑的 Visio 流程图，基于 Electron + Vue 3 + Flask 的跨平台桌面应用。
cover: /images/project-default.svg
draft: false
order: 4
repo: lzc2vsdx
downloads:
  - platform: Windows
    icon: ri-windows-fill
    version: ''
    requirement: Windows 10/11
    buttonText: 敬请期待
    buttonIcon: ri-download-2-line
    comingSoon: true
    secondaryLabel: 下载页面
    secondaryUrl: https://lazycat.cloud/download
  - platform: macOS
    icon: ri-apple-fill
    version: ''
    requirement: macOS 11+
    buttonText: 敬请期待
    buttonIcon: ri-download-2-line
    comingSoon: true
    secondaryLabel: 下载页面
    secondaryUrl: https://lazycat.cloud/download
  - platform: Linux
    icon: ri-ubuntu-fill
    version: ''
    requirement: 全版本
    buttonText: 敬请期待
    buttonIcon: ri-download-2-line
    comingSoon: true
    secondaryLabel: 下载页面
    secondaryUrl: https://lazycat.cloud/download
  - platform: LPK
    icon: ri-box-3-line
    version: ''
    requirement: 懒猫微服应用安装包
    buttonText: 敬请期待
    buttonIcon: ri-download-2-line
    comingSoon: true
    secondaryLabel: LPK 安装
    secondaryUrl: https://lazycat.cloud/lpk
---

懒猫微锶是一款把自然语言或图片转成 Visio 图表的工具。文本侧用内置规则（或可选的 OpenAI 兼容 LLM）解析出 6 种图表结构；图片侧配置视觉模型后自动识别图形与连线；再由本地 Graphviz 布局、SVG 预览，在装有 Visio 的机器上导出可编辑 `.vsdx`。基于 Electron + Vue 3 + Flask 构建，覆盖 Windows 便携与 Linux AppImage 两条桌面交付路径。

## 核心功能

- **文本生成**：流程图 / 时序图 / 组成图 / 关系图 / 架构图 / 泳道图，6 种图表
- **图片识别**：上传 PNG/JPG/SVG/WebP，配置视觉模型后自动识别为图表
- **生成进度**：分阶段进度条、节点/连线统计、SVG 预览、缩放与拖拽
- **在线微调**：流程图节点/连线可视化编辑，保存后重新生成
- **导出 `.vsdx`**：真实可编辑 Visio 文件（需 Windows + Microsoft Visio 2016+）
- **桌面打包**：Windows 便携 exe（单文件免安装）+ Linux AppImage（单文件免安装）

## 安装

- **Windows**：下载便携版 exe（单文件、双击即用、免安装）。
- **Linux**：下载 AppImage（单文件、内置 Graphviz，在任意 x86_64 Linux 桌面直接运行）。
- **懒猫远程**：通过 LPK 在懒猫微服上安装。
