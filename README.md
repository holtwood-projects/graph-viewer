**English** | [中文](#chinese)

<a id="top"></a>

# GraphViewer

A diagram editor that runs in the browser. It gives Mermaid, PlantUML, Graphviz, D2, and twelve other diagram syntaxes one editing interface, with live preview, local history, sharing, and export.

[Online demo](https://holtwood-projects.github.io/graph-viewer/)

## What it does

- Supports 16 engines, including Mermaid, Graphviz, PlantUML, D2, DBML, Vega/Vega-Lite, WaveDrom, BlockDiag, Nomnoml, Ditaa, SVGBob, and ERD.
- Renders Mermaid and Graphviz locally in the browser—Graphviz through WASM—so those diagrams do not leave the browser. The other engines are rendered through [Kroki](https://kroki.io).
- Provides a CodeMirror editor, debounced preview, multiple diagram workspaces, and local version snapshots.
- Shares diagrams through compressed URLs and exports SVG, PNG, HTML, Markdown, or source text. PDF download is not implemented.
- Includes an optional AI assistant. It is off by default; API keys stay in browser memory and are not stored. When used, diagram text is sent directly to the provider you configure.

The GitHub Pages demo is a static build: only the two local engines are available, and preview rendering is SVG-only. Run the Docker or Node service for all engines and engine-native PNG/PDF preview.

## Run locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/holtwood-projects/graph-viewer.git
cd graph-viewer
npm install
npm run dev
```

Open <http://localhost:3000>.

## Deployment

There are two ways to run it:

- **Static export**: no server required; only Mermaid and Graphviz, rendered locally as SVG.
- **Full service**: Node or Docker plus Kroki; all 16 engines and the preview render formats supported by each engine.

Docker is the simplest full installation:

```bash
# Use the public Kroki service
docker compose --profile prod up -d

# Or run Kroki locally so diagram text stays inside your network
docker compose -f docker-compose.yml -f docker-compose.kroki.yml \
  --profile prod --profile kroki up -d
```

For a static build:

```bash
npm run build:static   # output in out/
```

Configuration examples are in `.env.example`. The important ones are `KROKI_BASE_URL`, `KROKI_ALLOW_CLIENT_BASE_URL`, `KROKI_CLIENT_BASE_URL_ALLOWLIST`, `TRUST_PROXY`, and `PORT`. Keep client-supplied Kroki addresses disabled unless you control the deployment; otherwise the render proxy can become an SSRF risk. Put HTTPS in front of the service when exposing it to other people.

## Development

```bash
npm run dev           # development server
npm run build         # production build with API routes
npm run start         # start the production server
npm run test          # unit tests
npm run lint          # ESLint
npm run typecheck     # TypeScript checks
```

The architecture is intentionally plain Next.js: `app/` contains routes and API endpoints, `components/` the UI, `hooks/` state and rendering orchestration, and `lib/` engine configuration, rendering, export, AI, and server utilities.

![Architecture diagram](public/architecture-diagram.svg)

An interactive version of the diagram is available at `public/architecture.html` and on the [project site](https://holtwood-projects.github.io/graph-viewer/architecture.html).

## Notes

SVG output is sanitized with DOMPurify, Mermaid runs in strict security mode, and the server applies input length, timeout, cache, and rate-limit checks. PDF can be previewed through remote rendering, but PDF download is not implemented yet.

## License

[MIT](LICENSE). Built on Mermaid, Kroki, CodeMirror, Next.js, and Graphviz WASM.

---

<a id="chinese"></a>
[English](#top) | **中文**

# GraphViewer

一个在浏览器里编辑图表的工具。它把 Mermaid、PlantUML、Graphviz、D2 等 16 种图表语法放进同一个界面，支持实时预览、本地历史、分享和导出。

[在线演示](https://holtwood-projects.github.io/graph-viewer/)

## 能做什么

- 支持 16 种引擎，包括 Mermaid、Graphviz、PlantUML、D2、DBML、Vega/Vega-Lite、WaveDrom、BlockDiag、Nomnoml、Ditaa、SVGBob 和 ERD。
- Mermaid 和 Graphviz 在浏览器本地渲染，其中 Graphviz 使用 WASM；这些图表内容不会上传。其余引擎通过 [Kroki](https://kroki.io) 渲染。
- 使用 CodeMirror 编辑器，支持防抖实时预览、多图表工作区和本地版本快照。
- 可以用压缩 URL 分享图表，并导出 SVG、PNG、HTML、Markdown 或源码；暂不支持下载 PDF。
- 带有可选的 AI 辅助。默认关闭；API Key 只保存在浏览器内存里，不写入本地存储或服务器。启用后，图表文本会从浏览器直接发送给你配置的供应商。

GitHub Pages 上的演示是静态版本：只能用两个本地引擎，预览渲染也只有 SVG。需要全部引擎和引擎原生 PNG/PDF 预览时，请运行 Docker 或 Node 服务。

## 本地运行

需要 Node.js 20 或更高版本。

```bash
git clone https://github.com/holtwood-projects/graph-viewer.git
cd graph-viewer
npm install
npm run dev
```

打开 <http://localhost:3000>。

## 部署

有两种运行方式：

- **静态导出**：不需要服务器；只支持 Mermaid 和 Graphviz，并在浏览器本地渲染为 SVG。
- **完整服务**：Node 或 Docker 加 Kroki；支持全部 16 种引擎，以及各引擎本身支持的预览渲染格式。

最简单的完整部署方式是 Docker：

```bash
# 使用公共 Kroki 服务
docker compose --profile prod up -d

# 或自建 Kroki，让图表内容不离开内网
docker compose -f docker-compose.yml -f docker-compose.kroki.yml \
  --profile prod --profile kroki up -d
```

静态构建：

```bash
npm run build:static   # 产物在 out/
```

配置示例在 `.env.example`。主要变量是 `KROKI_BASE_URL`、`KROKI_ALLOW_CLIENT_BASE_URL`、`KROKI_CLIENT_BASE_URL_ALLOWLIST`、`TRUST_PROXY` 和 `PORT`。除非你完全控制部署环境，否则不要允许客户端任意指定 Kroki 地址，否则渲染代理可能带来 SSRF 风险。对外开放时请在前面加 HTTPS 反向代理。

## 开发

```bash
npm run dev           # 开发服务器
npm run build         # 含 API 路由的生产构建
npm run start         # 启动生产服务
npm run test          # 单元测试
npm run lint          # ESLint
npm run typecheck     # TypeScript 类型检查
```

代码结构比较直接：`app/` 放页面路由和 API，`components/` 放界面，`hooks/` 负责状态与渲染编排，`lib/` 放引擎配置、渲染、导出、AI 和服务端工具。

![架构图](public/architecture-diagram.svg)

交互版架构图可以打开 `public/architecture.html`，或访问[项目站点](https://holtwood-projects.github.io/graph-viewer/architecture.html)。

## 说明

SVG 会先经过 DOMPurify 清理，Mermaid 使用严格安全模式；服务端对输入长度、超时、缓存和访问频率做了限制。PDF 目前只能通过远程渲染预览，下载菜单还没有提供 PDF 导出。

## 许可证

[MIT](LICENSE)。项目基于 Mermaid、Kroki、CodeMirror、Next.js 和 Graphviz WASM 构建。
