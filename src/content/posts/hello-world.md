---
title: 你好，Yuikii.com！
published: 2026-12-09
description: 欢迎来到我的个人博客，基于 Astro + Fuwari 构建并部署在 Cloudflare Pages。
tags: ["随笔", "建站"]
category: 随笔
draft: false
---

欢迎来到 **yuikii.com**！这是博客的第一篇文章。

## 日常如何写新文章？

1. 在项目根目录运行命令快速生成新文章模板：

```bash
pnpm new-post my-first-post
```

2. 编辑 `src/content/posts/` 目录下生成的 `.md` 文件。
3. 提交并推送到 GitHub：

```bash
git add .
git commit -m "feat: add new post"
git push
```

推送完成后，Cloudflare Pages 会自动构建并在约 1 分钟内同步到 `https://yuikii.com`。
