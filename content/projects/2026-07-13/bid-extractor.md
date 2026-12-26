---
title: 文取星
date: 2026-07-13
slug: bid-extractor
draft: false
tags: [Vue, TypeScript, SQLite]
category: 招投标工具
series: 回旋标系列
cover: /images/project-default.svg
description: 智能文档提取工具
link: https://github.com/sikenali/bid-extractor
---

文取星是一款智能标书信息提取工具，在本地解析招标文件，规则化抽取关键字段，并按六大维度分类展示，为后续编写与校验提供结构化数据。

## 功能特性

- **本地解析**：基于 officeparser 本地解析 Word/PDF 等文档
- **字段抽取**：规则化抽取招标要求、评分标准等关键字段
- **分类展示**：按六大维度归类，结构化呈现
- **数据落地**：SQLite 本地存储，可复用
