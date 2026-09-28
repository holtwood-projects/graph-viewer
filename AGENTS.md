# AGENTS.md — GraphViewer

在浏览器中编辑、预览与分享图表的 Web 工具（Next.js 15 + React 19 + TypeScript）：支持 Mermaid、PlantUML、Graphviz、D2 等 16 种图表语法，本地 WASM 渲染为主、Kroki 远程渲染为辅。

## 常用命令

- `npm install` — 安装依赖（要求 Node.js >= 20、npm >= 10；CI 使用 `npm ci`）
- `npm run dev` — 启动开发服务器（http://localhost:3000）
- `npm run build` — 生产构建（standalone 输出，含 API 路由）
- `npm run build:static` — 静态导出到 `out/`（GitHub Pages 模式，脚本内部注入 `GITHUB_PAGES`）
- `npm run start` — 启动生产服务（`node .next/standalone/server.js`，需先 `npm run build`）
- `npm run test` — 运行全部单元测试（vitest 单次运行）
- `npm run test:watch` — watch 模式运行测试
- `npm run test:smoke` — 对运行中的服务做冒烟测试（默认打 `http://localhost:3000`，可用参数或 `APP_URL` 指定目标）
- `npm run lint` — ESLint 检查（`npm run lint:fix` 自动修复）
- `npm run typecheck` — TypeScript 类型检查（`tsc --noEmit`）
- `npm run format` — Prettier 格式化（`npm run format:check` 仅校验）

## 代码结构

- `app/` — Next.js App Router 路由层：`page.tsx` 落地页、`editor/` 编辑器页、`api/render/route.ts` Kroki 代理、`api/healthz/` 健康检查
- `components/` — UI 组件，按 `editor/`、`preview/`、`sidebar/`、`ai/`、`dialogs/`、`landing/`、`layout/`、`version/` 划分
- `hooks/` — React 状态与副作用（图表状态、渲染分流、实时预览、版本历史、AI 助手）
- `lib/` — 纯逻辑与配置：`diagramConfig.ts` 为引擎/格式唯一事实源，`render.ts` 负责本地/远程渲染分流，`runtime.ts` 为静态导出判断单一事实源，`export/` 多格式导出，`ai/` AI 客户端，`server/` 服务端缓存与限流
- `scripts/` — 构建与部署脚本（`build-static-export.mjs`、`smoke-test.mjs`、`deploy.sh`）
- `public/` — 静态资源、自托管字体、架构图（`architecture.html`）与 PWA 清单
- `changelog/archive/` — 历史变更归档文档
- `next.config.js` — 按 `GITHUB_PAGES` 环境变量在 `output: 'export'` 与 `'standalone'` 间切换（含 basePath 处理）
- `Dockerfile` / `docker-compose.yml` — 容器化部署（compose profile：`prod`、`kroki`、`dev`）

## 关键约束

- CI（GitHub Actions，Node 22）依次执行 lint → typecheck → test → build → build:static，提交前应保证全部通过
- 双运行模式：静态导出（GitHub Pages，仅 3 个本地引擎、仅 SVG 导出、禁用远程渲染）与完整服务（Docker/Node，全 16 引擎 + PNG/PDF 导出）；涉及渲染或导出的改动须兼顾 `isStaticExport` 分支（见 `lib/runtime.ts`）
- 新增/调整图表引擎、格式只改 `lib/diagramConfig.ts`，不要在组件里散落引擎判断
- 测试文件与源码同目录（`*.test.ts(x)`），使用 vitest + Testing Library；修改 `lib/`、`hooks/`、`app/api/` 时应同步补充或更新测试
- 安全基线：SVG 渲染前经 DOMPurify 净化，Mermaid 启用严格模式；Kroki 地址必须走服务端规范化与白名单校验，不得放宽 SSRF 防护（`KROKI_ALLOW_CLIENT_BASE_URL` 默认 false）；AI API Key 仅存内存、不写入 localStorage 或服务端
- 代码风格由 ESLint + Prettier（含 `prettier-plugin-tailwindcss`）约束，`.editorconfig` 规定缩进

## 文档约定

- CHANGELOG.md：面向用户的变更在合入时写入 [Unreleased]（Keep a Changelog zh-CN 格式）
- 文档全中文
