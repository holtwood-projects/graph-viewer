**English** | [中文](#chinese)

<a id="top"></a>

# GraphViewer

<p align="center">
  Edit, preview, and share diagrams in the browser<br/>
  <em>Supports 16 syntaxes including Mermaid, PlantUML, Graphviz, and D2 — ready to use out of the box</em>
</p>

<p align="center">
  <a href="https://holtwood-projects.github.io/graph-viewer/"><strong>Online demo</strong></a>
  ·
  <a href="#quick-start">Quick Start</a>
  ·
  <a href="#supported-engines">Supported Engines</a>
  ·
  <a href="#deployment">Deployment</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue.svg" alt="Version">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License"></a>
  <img src="https://img.shields.io/badge/Next.js-15-black.svg" alt="Next.js">
  <img src="https://img.shields.io/badge/React-19-61DAFB.svg" alt="React">
</p>

---

## Introduction

GraphViewer is a diagram editing and preview tool that provides a unified editor, real-time preview, and export capabilities.

- **16 diagram syntaxes**, switchable within the same interface, no need to switch tools
- **Hybrid rendering**: common engines (Mermaid / Graphviz) render locally in the browser via WASM — private, with no diagram upload; other engines are rendered remotely via [Kroki](https://kroki.io)
- **Complete workflow**: real-time preview, multi-diagram workspaces, version history, LZ-compressed share links, multi-format export (SVG / PNG / HTML / Markdown)

> The online demo is deployed on GitHub Pages and only includes the 2 local engines, for a quick try. The full capabilities require deployment via Docker or the Node service.

---

## Features

- **Unified multi-engine experience** — 16 engines including Mermaid, PlantUML, Graphviz, D2, Vega / Vega-Lite, and WaveDrom
- **Local-first, remote supplement** — local WASM instant rendering with no diagram upload; remote Kroki covers more syntaxes
- **WYSIWYG** — CodeMirror editing, syntax highlighting, debounced live preview
- **Workspace management** — local persistence of multiple diagrams, version snapshots, workspace import/export
- **Sharing and export** — URL-compressed sharing (about 100 bytes), SVG / PNG (2x/4x) / HTML / Markdown / source export
- **Optional AI assistance** — bring your own key to connect directly to model providers; supports code analysis, generation, and fixes (off by default, never persisted)

---

## Quick Start

### Online

No installation needed — just open: **https://holtwood-projects.github.io/graph-viewer/**

### Run Locally

Requirements: Node.js >= 20, npm >= 10

```bash
git clone https://github.com/holtwood-projects/graph-viewer.git
cd graph-viewer
npm install
npm run dev
# 打开 http://localhost:3000
```

### Environment Variables (Optional)

Copy `.env.example` to `.env` and modify as needed:

| Variable                          | Description                                                                                                   | Default                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `KROKI_BASE_URL`                  | Kroki service address                                                                                         | `https://kroki.io`                       |
| `KROKI_ALLOW_CLIENT_BASE_URL`     | Whether to allow clients to specify an arbitrary Kroki address (SSRF risk; enable only in development)        | `false`                                  |
| `KROKI_CLIENT_BASE_URL_ALLOWLIST` | Allowlist of client Kroki addresses, comma-separated                                                          | Empty (only `KROKI_BASE_URL` is allowed) |
| `TRUST_PROXY`                     | Trust `X-Real-IP` / the rightmost `X-Forwarded-For` hop for rate limiting; enable only behind a reverse proxy | `false`                                  |
| `PORT`                            | Service port                                                                                                  | `3000`                                   |

---

## Supported Engines

| Engine                                                                                                                                                               | Rendering    | Description                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------- |
| [Mermaid](https://mermaid.js.org/)                                                                                                                                   | Local WASM   | Flowcharts, sequence diagrams, Gantt charts, class diagrams, etc.      |
| [Graphviz](https://graphviz.org/)                                                                                                                                    | Local WASM   | DOT language, multiple layout engines                                  |
| [DBML](https://dbml.dbdiagram.io/)                                                                                                                                   | Remote Kroki | Database schema and ER-style diagrams                                  |
| [PlantUML](https://plantuml.com/)                                                                                                                                    | Remote Kroki | UML, mind maps, WBS, etc.                                              |
| [D2](https://d2lang.com/)                                                                                                                                            | Remote Kroki | Declarative modern diagrams                                            |
| BlockDiag / NwDiag / ActDiag / SeqDiag                                                                                                                               | Remote Kroki | Block diagrams, network diagrams, activity diagrams, sequence diagrams |
| [Vega](https://vega.github.io/vega/) / [Vega-Lite](https://vega.github.io/vega-lite/)                                                                                | Remote Kroki | Declarative data visualization                                         |
| [WaveDrom](https://wavedrom.com/)                                                                                                                                    | Remote Kroki | Digital timing waveforms                                               |
| [Nomnoml](https://nomnoml.com/) / [Ditaa](https://ditaa.sourceforge.net/) / [SVGBob](https://github.com/ivanceras/svgbob) / [ERD](https://github.com/BurntSushi/erd) | Remote Kroki | Simplified UML, ASCII to diagram, entity-relationship diagrams         |

> **Two runtime modes**
>
> - **Static export (GitHub Pages)**: only the 2 local engines, SVG-only export, no server required
> - **Full service (Docker / Node)**: proxies Kroki via `/api/render`, supports all 16 engines, with format availability defined per engine
>
> PDF rendering is currently a remote preview only; the download menu does not yet offer PDF export.

---

## Deployment

### Mode Comparison

|                      | GitHub Pages (static)       | Docker (full service, recommended)            |
| -------------------- | --------------------------- | --------------------------------------------- |
| Number of engines    | 2 local engines             | All 16                                        |
| Export formats       | SVG                         | SVG / PNG / HTML / Markdown                   |
| Service dependencies | None                        | Node service + Kroki (optionally self-hosted) |
| Use cases            | Quick try-out, personal use | Team use, production deployment               |

### Docker Deployment

Self-hosting unlocks the full capability set: all 16 engines, the export formats each engine supports, and — with the bundled `kroki` profile — zero outbound diagram data. Remote engines normally render via kroki.io; self-hosting Kroki keeps every diagram inside your network.

```bash
# 使用公共 Kroki
docker compose --profile prod up -d

# 自建 Kroki（含 Mermaid companion，数据不出内网）
docker compose -f docker-compose.yml -f docker-compose.kroki.yml \
  --profile prod --profile kroki up -d
```

Security knobs (see [.env.example](./.env.example)): keep `KROKI_ALLOW_CLIENT_BASE_URL=false` so the server only renders against the Kroki you configured, and restrict `KROKI_CLIENT_BASE_URL_ALLOWLIST` to origins you control. Put a TLS reverse proxy in front of port 3000 for anything user-facing.

| Profile | Description                                                                 |
| ------- | --------------------------------------------------------------------------- |
| `prod`  | Production web service                                                      |
| `kroki` | Self-hosted Kroki + Mermaid companion (requires `docker-compose.kroki.yml`) |
| `dev`   | Development environment (hot reload)                                        |

Quick script: `ENV=prod ./scripts/deploy.sh`, with a built-in liveness check (`/api/healthz`); use `/api/readyz` to verify the Kroki dependency.

### Static Deployment (GitHub Pages)

```bash
npm run build:static
# 产物在 out/，可直接托管至任意静态服务
```

When pushing to the `main` branch, `.github/workflows/pages.yml` builds and publishes automatically.

---

## Local Development

```bash
npm run dev          # 开发服务器 http://localhost:3000
npm run build        # 生产构建（含 API 路由）
npm run build:static # 静态导出
npm run start        # 启动生产服务（需先 build）

npm run test         # 单测（vitest）
npm run lint         # ESLint
npm run typecheck    # TypeScript 类型检查
npm run format       # Prettier 格式化
```

---

## Architecture

![GraphViewer architecture diagram](public/architecture-diagram.svg)

> Light-themed static diagram. Interactive version (supports light/dark themes, path highlighting, and export): [view online](https://holtwood-projects.github.io/graph-viewer/architecture.html) or open `public/architecture.html` locally.

**Layer overview**

- `app/` — routing layer (Next.js App Router: `editor/`, `api/render`, `api/healthz`)
- `components/` — UI layer (organized by `editor/` `preview/` `sidebar/` `ai/` `dialogs/` `landing/`)
- `hooks/` — state and side effects (diagram state, render dispatch, live preview, version history, AI)
- `lib/` — pure logic and configuration (`diagramConfig.ts` is the single source of truth for engines, `render.ts` handles local/remote dispatch, and `export/` `ai/` `server/` handle export, AI, and server-side capabilities respectively)
- `scripts/` — build and deployment scripts

<details>
<summary>Key file index (for contributors)</summary>

| Responsibility                      | File                                                   |
| ----------------------------------- | ------------------------------------------------------ |
| Engine / format / group definitions | `lib/diagramConfig.ts`                                 |
| Static export detection             | `lib/runtime.ts`                                       |
| App constants                       | `lib/config.ts`                                        |
| Diagram state                       | `lib/diagramContext.tsx`, `hooks/useDiagramState.ts`   |
| Render dispatch                     | `hooks/useDiagramRender.ts`, `lib/render.ts`           |
| Live preview                        | `hooks/useLivePreview.ts`                              |
| Kroki proxy                         | `app/api/render/route.ts`                              |
| Cache / rate limiting               | `lib/server/renderCache.ts`, `lib/server/rateLimit.ts` |
| Static export build                 | `scripts/build-static-export.mjs`, `next.config.js`    |

</details>

---

## Security Notes

- SVG is sanitized with [DOMPurify](https://github.com/cure53/DOMPurify) before rendering; Mermaid runs in strict security mode
- Kroki addresses are normalized and validated against an allowlist; arbitrary client-specified addresses are denied by default
- The server enforces constraints on input length, request timeouts, concurrent deduplication, and rate limits
- The AI feature is optional; API keys are kept in memory only and the browser connects directly to providers — never written to localStorage or the server
- Security response headers such as `X-Frame-Options: DENY` are sent in production

---

## Project Status

This project is maintained again. The code and documentation are usable as-is; issues and feature proposals are welcome via [Issues](https://github.com/holtwood-projects/graph-viewer/issues).

## License

[MIT](LICENSE)

## Acknowledgements

Built on [Mermaid](https://mermaid.js.org/), [Kroki](https://kroki.io/), [CodeMirror](https://codemirror.net/), [Next.js](https://nextjs.org/), and [Graphviz WASM](https://github.com/hpcc-systems/hpcc-js-wasm); thanks to the open source community.

---

<a id="chinese"></a>
[English](#top) | **中文**

# GraphViewer

<p align="center">
  在浏览器中编辑、预览与分享图表<br/>
  <em>支持 Mermaid、PlantUML、Graphviz、D2 等 16 种语法，开箱即用</em>
</p>

<p align="center">
  <a href="https://holtwood-projects.github.io/graph-viewer/"><strong>在线演示</strong></a>
  ·
  <a href="#快速开始">快速开始</a>
  ·
  <a href="#支持的引擎">支持的引擎</a>
  ·
  <a href="#部署">部署</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-blue.svg" alt="Version">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License"></a>
  <img src="https://img.shields.io/badge/Next.js-15-black.svg" alt="Next.js">
  <img src="https://img.shields.io/badge/React-19-61DAFB.svg" alt="React">
</p>

---

## 简介

GraphViewer 是一个图表编辑与预览工具，提供统一的编辑器、实时预览和导出能力。

- **16 种图表语法**，同一界面内切换，无需更换工具
- **混合渲染**：常用引擎（Mermaid / Graphviz）在浏览器内通过 WASM 本地渲染，图表代码不上传；其余引擎通过 [Kroki](https://kroki.io) 远程渲染
- **完整工作流**：实时预览、多图表工作区、版本历史、LZ 压缩分享链接、多格式导出（SVG / PNG / HTML / Markdown）

> 在线演示部署于 GitHub Pages，仅含 2 个本地引擎，用于快速体验。完整能力需通过 Docker 或 Node 服务部署。

---

## 特性

- **多引擎统一体验** — Mermaid、PlantUML、Graphviz、D2、Vega / Vega-Lite、WaveDrom 等 16 个引擎
- **本地优先，远程补充** — 本地 WASM 即时渲染，图表代码不上传；远程 Kroki 覆盖更多语法
- **所见即所得** — CodeMirror 编辑、语法高亮、防抖实时预览
- **工作区管理** — 多图表本地持久化、版本快照、导入/导出工作区
- **分享与导出** — URL 压缩分享（约 100 字节）、SVG / PNG（2x/4x）/ HTML / Markdown / 源码导出
- **可选 AI 辅助** — 自带 Key 直连模型供应商，支持代码分析、生成与修复（默认关闭，不落盘）

---

## 快速开始

### 在线体验

无需安装，直接打开：**https://holtwood-projects.github.io/graph-viewer/**

### 本地运行

要求：Node.js >= 20，npm >= 10

```bash
git clone https://github.com/holtwood-projects/graph-viewer.git
cd graph-viewer
npm install
npm run dev
# 打开 http://localhost:3000
```

### 环境变量（可选）

复制 `.env.example` 为 `.env` 后按需修改：

| 变量                              | 说明                                                                            | 默认值                          |
| --------------------------------- | ------------------------------------------------------------------------------- | ------------------------------- |
| `KROKI_BASE_URL`                  | Kroki 服务地址                                                                  | `https://kroki.io`              |
| `KROKI_ALLOW_CLIENT_BASE_URL`     | 是否允许客户端指定任意 Kroki 地址（有 SSRF 风险，仅开发环境开启）               | `false`                         |
| `KROKI_CLIENT_BASE_URL_ALLOWLIST` | 允许的客户端 Kroki 地址白名单，逗号分隔                                         | 为空（仅允许 `KROKI_BASE_URL`） |
| `TRUST_PROXY`                     | 是否信任 `X-Real-IP` / `X-Forwarded-For` 最右一跳做限流；仅在可信反向代理后开启 | `false`                         |
| `PORT`                            | 服务端口                                                                        | `3000`                          |

---

## 支持的引擎

| 引擎                                                                                                                                                                 | 渲染方式   | 说明                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | -------------------------------- |
| [Mermaid](https://mermaid.js.org/)                                                                                                                                   | 本地 WASM  | 流程图、时序图、甘特图、类图等   |
| [Graphviz](https://graphviz.org/)                                                                                                                                    | 本地 WASM  | DOT 语言，多布局引擎             |
| [DBML](https://dbml.dbdiagram.io/)                                                                                                                                   | 远程 Kroki | 数据库模式与 ER 风格结构图       |
| [PlantUML](https://plantuml.com/)                                                                                                                                    | 远程 Kroki | UML、思维导图、WBS 等            |
| [D2](https://d2lang.com/)                                                                                                                                            | 远程 Kroki | 声明式现代图表                   |
| BlockDiag / NwDiag / ActDiag / SeqDiag                                                                                                                               | 远程 Kroki | 块状图、网络图、活动图、时序图   |
| [Vega](https://vega.github.io/vega/) / [Vega-Lite](https://vega.github.io/vega-lite/)                                                                                | 远程 Kroki | 声明式数据可视化                 |
| [WaveDrom](https://wavedrom.com/)                                                                                                                                    | 远程 Kroki | 数字时序波形                     |
| [Nomnoml](https://nomnoml.com/) / [Ditaa](https://ditaa.sourceforge.net/) / [SVGBob](https://github.com/ivanceras/svgbob) / [ERD](https://github.com/BurntSushi/erd) | 远程 Kroki | UML 简绘、ASCII 转图、实体关系图 |

> **两种运行模式**
>
> - **静态导出（GitHub Pages）**：仅 2 个本地引擎，导出仅 SVG，无需服务端
> - **完整服务（Docker / Node）**：通过 `/api/render` 代理 Kroki，支持全部 16 引擎，具体可用格式由各引擎决定
>
> PDF 目前仅支持远程预览；下载菜单尚未提供 PDF 导出。

---

## 部署

### 模式对比

|          | GitHub Pages（静态） | Docker（完整服务，推荐）      |
| -------- | -------------------- | ----------------------------- |
| 引擎数量 | 2 个本地引擎         | 全部 16 个                    |
| 导出格式 | SVG                  | SVG / PNG / HTML / Markdown   |
| 服务依赖 | 无                   | Node 服务 + Kroki（可选自建） |
| 适用场景 | 快速体验、个人试用   | 团队使用、生产部署            |

### Docker 部署

自部署即解锁完整能力：全部 16 种引擎、各引擎支持的导出格式，配合内置的 `kroki` profile 还能做到图表数据零出网。远程引擎默认经 kroki.io 渲染；自建 Kroki 后，所有图表都留在你的内网里。

```bash
# 使用公共 Kroki
docker compose --profile prod up -d

# 自建 Kroki（含 Mermaid companion，数据不出内网）
docker compose -f docker-compose.yml -f docker-compose.kroki.yml \
  --profile prod --profile kroki up -d
```

安全配置（见 [.env.example](./.env.example)）：保持 `KROKI_ALLOW_CLIENT_BASE_URL=false`，让服务端只向你自己配置的 Kroki 发起渲染；`KROKI_CLIENT_BASE_URL_ALLOWLIST` 只填写你信任的来源。面向用户访问时，请在 3000 端口前加 TLS 反向代理。

| Profile | 说明                                                                |
| ------- | ------------------------------------------------------------------- |
| `prod`  | 生产 Web 服务                                                       |
| `kroki` | 自建 Kroki + Mermaid companion（需配合 `docker-compose.kroki.yml`） |
| `dev`   | 开发环境（热重载）                                                  |

快捷脚本：`ENV=prod ./scripts/deploy.sh`，内置健康检查（`/api/healthz`）。

### 静态部署（GitHub Pages）

```bash
npm run build:static
# 产物在 out/，可直接托管至任意静态服务
```

推送到 `main` 分支时，由 `.github/workflows/pages.yml` 自动构建并发布。

---

## 本地开发

```bash
npm run dev          # 开发服务器 http://localhost:3000
npm run build        # 生产构建（含 API 路由）
npm run build:static # 静态导出
npm run start        # 启动生产服务（需先 build）

npm run test         # 单测（vitest）
npm run lint         # ESLint
npm run typecheck    # TypeScript 类型检查
npm run format       # Prettier 格式化
```

---

## 架构

![GraphViewer 架构图](public/architecture-diagram.svg)

> 浅色静态示意图。可交互版本（支持明暗主题、路径高亮与导出）：[在线查看](https://holtwood-projects.github.io/graph-viewer/architecture.html) 或本地打开 `public/architecture.html`。

**分层简述**

- `app/` — 路由层（Next.js App Router，`editor/`、`api/render`、`api/healthz`）
- `components/` — UI 层（按 `editor/` `preview/` `sidebar/` `ai/` `dialogs/` `landing/` 划分）
- `hooks/` — 状态与副作用（图表状态、渲染分流、实时预览、版本历史、AI）
- `lib/` — 纯逻辑与配置（`diagramConfig.ts` 为引擎唯一事实源，`render.ts` 负责本地/远程分流，`export/` `ai/` `server/` 分别处理导出、AI 与服务端能力）
- `scripts/` — 构建与部署脚本

<details>
<summary>关键文件索引（面向贡献者）</summary>

| 职责                   | 文件                                                   |
| ---------------------- | ------------------------------------------------------ |
| 引擎 / 格式 / 分组定义 | `lib/diagramConfig.ts`                                 |
| 静态导出判断           | `lib/runtime.ts`                                       |
| 应用常量               | `lib/config.ts`                                        |
| 图表状态               | `lib/diagramContext.tsx`、`hooks/useDiagramState.ts`   |
| 渲染分流               | `hooks/useDiagramRender.ts`、`lib/render.ts`           |
| 实时预览               | `hooks/useLivePreview.ts`                              |
| Kroki 代理             | `app/api/render/route.ts`                              |
| 缓存 / 限流            | `lib/server/renderCache.ts`、`lib/server/rateLimit.ts` |
| 静态导出构建           | `scripts/build-static-export.mjs`、`next.config.js`    |

</details>

---

## 安全说明

- SVG 渲染前经 [DOMPurify](https://github.com/cure53/DOMPurify) 净化，Mermaid 启用严格安全模式
- Kroki 地址做规范化与白名单校验，默认禁止客户端任意指定
- 服务端对输入长度、请求超时、并发去重与速率限制做约束
- AI 功能为可选，API Key 仅存于内存、浏览器直连供应商，不写入 localStorage 或服务端
- 生产环境下发 `X-Frame-Options: DENY` 等安全响应头

---

## 项目状态

本项目已恢复维护。现有代码与文档可直接使用，欢迎通过 [Issue](https://github.com/holtwood-projects/graph-viewer/issues) 反馈问题或提出改进建议。

## 许可证

[MIT](LICENSE)

## 致谢

基于 [Mermaid](https://mermaid.js.org/)、[Kroki](https://kroki.io/)、[CodeMirror](https://codemirror.net/)、[Next.js](https://nextjs.org/)、[Graphviz WASM](https://github.com/hpcc-systems/hpcc-js-wasm) 构建，感谢开源社区。
