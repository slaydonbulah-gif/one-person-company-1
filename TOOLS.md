# TOOLS.md - 项目核心路径

**开发环境：**
- Vite server → http://localhost:5174
- OpenClaw gateway → http://127.0.0.1:18789
- 聊天界面 → http://localhost:5174/#chat

**设计文件（桌面）：**
- 我的公司 → ` C:\Users\win\.openclaw\workspace\one-person-company\src\pages\MyCompany.tsx
- C:\Users\win\.openclaw\workspace\openclaw ui  youce  里有各个导航的右侧界面设计
**当前状态：**
- 一人公司平台 v0.5 开发中
- Token 每日充 ¥10（可持续模式）
- 目标：2026-12-31 前 ¥1000 万收入

细节见 MEMORY.md；每日日志在 memory/YYYY-MM-DD.md

<!-- clawx:begin -->
## ClawX Tool Notes

### uv (Python)

- `uv` is bundled with ClawX and on PATH. Do NOT use bare `python` or `pip`.
- Run scripts: `uv run python <script>` | Install packages: `uv pip install <package>`

### Browser

- `browser` tool provides full automation (scraping, form filling, testing) via an isolated managed browser.
- Flow: `action="start"` → `action="snapshot"` (see page + get element refs like `e12`) → `action="act"` (click/type using refs).
- Open new tabs: `action="open"` with `targetUrl`.
- To just open a URL for the user to view, use `shell:openExternal` instead.
<!-- clawx:end -->
