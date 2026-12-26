---
title: 懒猫编辑器
date: 2026-12-26
slug: app-lzeditor
tagline: 本地优先 Markdown 写作与公众号排版工作台
version: ''
description: 为创作者、运营者与团队打造的本地优先 Markdown 写作与公众号排版工作台，融合所见即所得编辑、AI 辅助写作、实时大纲预览与多端导出。
cover: /images/project-default.svg
draft: false
order: 3
repo: lzeditor
downloads: []
---

懒猫编辑器（LZEditor）是一款为创作者、运营者与团队打造的本地优先 Markdown 写作与公众号排版工作台。它把所见即所得区块编辑、CodeMirror 源码模式、AI 辅助写作、实时大纲与预览、公众号文章排版与多端导出融为一体。所有文档、配置与 API Key 默认保存在本机，不依赖业务服务端；同时提供 LPK 云部署与 Electron 桌面客户端，离线可用、开箱即用。

## 核心功能

- **Markdown 编辑**：所见即所得区块编辑 + CodeMirror 源码模式无缝切换，支持标题、列表、表格、代码块、公式、Mermaid 图表与图片
- **公众号排版**：公众号文章样式预览与排版适配，iPhone / Android / iPad 机型预览，一键复制可粘贴到公众号
- **AI 辅助写作**：摘要、续写、润色、翻译与对话式改写，支持 OpenAI / Anthropic 协议与自定义端点
- **文档管理**：新建、切换、导入、文档库与最近打开记录，数据保存在本机
- **大纲与预览**：标题大纲导航、层级过滤、即时预览、排版预览与样式切换
- **历史版本**：保存编辑历史并支持回退到任意版本
- **导出格式**：Markdown、HTML、PDF、DOCX、EPUB、XLSX、PNG、SVG，以及公众号可粘贴内容
- **主题外观**：浅色 / 深色主题、强调色、导航布局、字体与排版参数调节

## 安装

- **LPK 部署**：在懒猫微服上通过 `lzc-cli lpk install cloud.lazycat.app.lzeditor-<版本>.lpk` 安装，公网访问。
- **桌面 / Linux**：Windows 为单文件便携版双击即用；macOS / Linux 下载对应平台安装包。
