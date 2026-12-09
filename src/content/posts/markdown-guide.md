---
title: Markdown 写作与排版速查指南
published: 2026-12-09
description: 收录本站支持的全部 Markdown 扩展语法：代码高亮、提示框、数学公式、目录与 GitHub 卡片，写文章时直接参考。
tags: ["指南", "Markdown", "Astro"]
category: 技术
draft: false
---

这篇文章整理了 **yuikii.com** 已经内置的全部 Markdown 扩展能力，平时写新文章可以直接照着抄。

## 1. 提示框（Admonitions）

支持五种不同语义的提示框，用来突出重点非常清晰：

:::note
这是一条 **Note（笔记）** 提示，适合补充背景说明。
:::

:::tip
这是一条 **Tip（小贴士）** 提示，适合放实用技巧或快捷键。
:::

:::important
这是一条 **Important（重要）** 提示，用来强调不可忽略的步骤。
:::

:::warning
这是一条 **Warning（注意）** 提示，提醒潜在坑点。
:::

:::caution
这是一条 **Caution（警示）** 提示，提醒高风险操作。
:::

---

## 2. 代码块高亮与一键复制

内置 Expressive Code，自带语言角标、行号显示与右上角一键复制按钮：

```ts title="src/utils/hello.ts"
export function greet(name: string): string {
	return `欢迎来到 ${name} 的个人博客 ✨`;
}

console.log(greet("Yuikii"));
```

---

## 3. LaTeX 数学公式（KaTeX）

支持行内公式，例如欧拉恒等式 $e^{i\pi} + 1 = 0$，也支持独立块级公式：

$$
\int_{-\infty}^{+\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

---

## 4. GitHub 仓库卡片

只需要写一行 `::github{repo="用户名/仓库名"}`，就能自动渲染精致的开源项目卡片：

::github{repo="indexasuna/yuikii-blog"}

---

## 5. 表格与任务清单

| 快捷命令 | 作用 |
| :--- | :--- |
| `pnpm dev` | 启动本地实时预览 |
| `pnpm new-post 标题` | 一键生成新文章 Markdown 模板 |
| `pnpm build` | 生成静态页面与 Pagefind 中文搜索索引 |

- [x] 完成域名绑定与 Cloudflare Pages 自动部署
- [x] 配置日系轻量二次元主题与专属横幅
- [x] 接入樱花飘落特效、友链、追番清单与统计
- [ ] 写下更多有趣的故事与技术笔记
