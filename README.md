# 勺子工坊（Hugo 第一版草稿）

状态：本地草稿，**尚未部署**。旧的节点程序、KV 绑定和 `ADMIN` 变量都还没动。

## 结构

| 路径 | 用途 |
|---|---|
| `hugo.toml` | 站名、域名、菜单 |
| `content/posts/` | 文章，一篇一个 Markdown 文件 |
| `content/about.md` | 关于页 |
| `layouts/` | 页面模板（简洁深色，无外部主题依赖） |
| `static/css/style.css` | 样式 |
| `archetypes/default.md` | 新文章模板 |

## 以后自己更新文章（不用装 Hugo）

1. 打开 GitHub 仓库，进 `content/posts/`；
2. 新建文件，文件名用英文和连字符，如 `my-new-post.md`；
3. 复制下面模板，改标题、日期、分类，正文用 Markdown 写；
4. 提交（Commit）。Cloudflare Pages 会自动构建，几分钟后网站更新。

```markdown
---
title: "文章标题"
date: 2026-12-21
draft: false
categories: ["硬件"]
tags: ["X99"]
description: "一句话摘要。"
---

正文……
```

`draft: true` 是草稿，不发布；改成 `false` 才上线。

## 部署清单（确认后再做）

1. 在 GitHub 新建仓库（建议名 `blog`），把本目录全部文件推上去；
2. Cloudflare → Workers & Pages → 新建 Pages 项目并连接该仓库。
   - 现有 `shaozi` 项目是手动上传、没连 Git；如果后台不允许改成 Git 连接，就新建项目，再把自定义域 `shaozi.ccwu.cc` 迁过去；
3. 构建设置：Production branch `main`；Build command `hugo --gc --minify`；Build output directory `public`；
4. 环境变量加 `HUGO_VERSION`，填 `0.172.3`（本草稿已用此版本实测构建通过，不带 `v`），否则 Cloudflare 默认版本可能太旧；
5. 部署成功后打开 `https://shaozi.ccwu.cc/` 检查首页、文章、关于页；
6. 确认新站正常后，再清理旧项目：KV 绑定、`ADMIN` 变量、多余的 `shaozi.shaozi.ccwu.cc` CNAME 记录。

## 红线

- 博客和 GitHub 仓库都是公开的：不放公司项目内容、个人信息、任何 API Key / 密码；
- 草稿文章（X99、免费 API 两篇）补完并检查后再把 `draft` 改为 `false`。
