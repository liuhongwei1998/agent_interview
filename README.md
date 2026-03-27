# Agent Interview

一个面向中文开发者的 `Agent 面试题内容站`。项目使用 `Astro + Markdown`，把题库、专题和长文放进同一套内容系统，目标是持续输出高质量内容，并把流量引导到你的公众号或个人号。

## 本地启动

```bash
npm install
npm run dev
```

构建检查：

```bash
npm run build
```

## 目录说明

- `src/content/questions`：结构化面试题
- `src/content/articles`：专题长文
- `src/content/topics`：主题聚合页
- `src/config/site.ts`：站点名称、作者、CTA 链接、标签元数据
- `docs/process`：写作模板和发布 SOP
- `.github/workflows/deploy.yml`：GitHub Pages 自动部署

## 初始化后你需要优先改的地方

1. 修改 `src/config/site.ts` 里的作者名和 `ctaHref`。
2. 继续补充至少 20 道题，优先覆盖 `Workflow`、`Tool Calling`、`Memory`、`RAG`、`Multi-Agent`。
3. 把首页 hero 文案和 about 页替换成更贴近你个人定位的表达。

## GitHub Pages 部署

默认工作流会在 `main` 分支 push 后构建并部署。工作流里会自动设置：

- `SITE_URL=https://<github_owner>.github.io`
- `BASE_PATH=/<repo_name>`

如果你后续使用自定义域名，可以在仓库环境变量或 `astro.config.mjs` 中调整。

