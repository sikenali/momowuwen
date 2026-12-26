---
title: 懒猫微邮
date: 2026-12-26
slug: app-lzmail
tagline: 自托管多账号聚合邮件客户端
version: ''
description: 面向 NAS / 私有部署场景的自托管邮件客户端，支持多邮箱账号聚合管理、IMAP 实时同步、邮件本地归档与全文检索。
cover: /images/project-default.svg
draft: false
order: 1
repo: lzmail
downloads: []
---

懒猫微邮（LZMail）是一款面向 NAS / 私有部署场景的自托管邮件客户端，支持多邮箱账号聚合管理、IMAP 实时同步、邮件本地归档与全文检索。后端采用 Go + 嵌入式 SQLite，前端基于 Next.js 15，同时支持桌面浏览器与移动端访问。

## 核心功能

- **多账号管理**：Gmail、Outlook、QQ、网易、iCloud、Yahoo、Exchange 等，支持 OAuth 2.0 / 授权码双模式，密码 AES 加密存储
- **IMAP 同步**：IDLE 实时推送 / Polling 轮询双模式，连接复用、断线自动重连
- **邮件归档**：本地 `.eml` 原始归档存储，附件独立保存与下载
- **邮件收发**：收件箱（所有/未读/附件/标星），快捷回复，附件下载，文件夹移动
- **邮件撰写**：发件人选择、收件人/抄送/密送、富文本工具栏、定时发送
- **联系人管理**：卡片 / 表格双视图，字母分组，搜索过滤，IMAP 通讯录同步
- **仪表盘统计**：总邮件/未读/已发送/附件统计，趋势折线图，存储用量
- **移动端适配**：响应式布局，手机/平板均可正常使用

## 安装

- **LPK 部署**：在懒猫微服上通过 `lzc-cli lpk install cloud.lazycat.app.lzmail-<版本>.lpk` 安装，浏览器访问。
- **桌面 / Linux**：从下方对应平台下载安装包（Windows / macOS / Linux / LPK），按平台说明运行。
