---
title: 懒猫微视
date: 2026-12-26
slug: app-lptv
tagline: 远程电视直播客户端
version: ''
description: 加载 YSP 官方电视直播并注入增强 UI 层的跨平台电视客户端，覆盖 Linux 桌面、Windows 便携、macOS 桌面、懒猫远程应用与 Android TV 五条交付路径。
cover: /images/project-default.svg
draft: false
order: 2
repo: lptv
downloads: []
---

懒猫微视（LPTV，又名「老婆TV」）是一款远程电视直播客户端。壳只做一件事：加载 YSP 官方 TV 直播页并注入增强 UI 层，播放永远由官方页面完成。基于 Electron + Capacitor 构建，覆盖 Linux 桌面、Windows 便携、macOS 桌面、懒猫远程应用（catlink / LPK）与 Android TV 五条交付路径。

## 核心功能

- **频道直播**：59 频道（央视 21 / CGTN 6 / 卫视 32），官方页 H.264-over-MSE 直解播放
- **注入层 UI**：顶栏 / 控制栏 / 频道面板 / EPG / 设置 / 手势 / 浮窗 / 悬浮窗
- **录制与截图**：MediaRecorder webm 分块录制、PNG 画面截图落盘
- **窗口控制**：最大化 / 全屏 / 浮窗 / 置顶 / 缩放 / 拖拽，浮窗自适应视频比例
- **状态持久化**：lastPid / favs / resumeLast / fit / perfMode 等白名单 JSON 落盘
- **视频流畅度**：关闭渲染 / 定时器 / 电源节流，远程与浮窗下不再假卡顿

## 安装

- **Linux 桌面**：下载 AppImage，在任意 x86_64 Linux 桌面直接运行。
- **Windows**：下载便携版（双击即用、免安装）或安装版。
- **macOS**：下载 ARM / Intel 对应 DMG，拖入 Applications 即可。
- **懒猫远程 / Android**：通过 LPK 或 APK 安装，在浏览器 / 安卓设备上观看。
