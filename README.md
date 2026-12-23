# langgraph-python-vue: CopilotKit docs QA (LangGraph, Python, Vue)

QA harness for https://docs.copilotkit.ai/vue/langgraph-python. Every reachable doc page has a route in a real Vue 3 + Vite app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/         LangGraph Python agents (uv): main.py 8371 (quickstart agent, FastAPI + ag-ui-langgraph),
                 langgraph dev graphs a/ 8372, b/ 8374, c/ 8376
my-copilot-app/  Vite app (5300), one root per doc page (src/App.vue routes by path, src/pages/<Page>App.vue);
                 runtime server.openai.ts (8370, one CopilotRuntime per path prefix); the quickstart's own server.ts (8375)
autorecorder/    clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/    docs snapshot used by the drift check
assignment.json  per-page status, findings and clip links
start-all.sh     starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; for the threads pages `my-copilot-app/.env.intelligence`: `CPK_INTELLIGENCE_API_KEY=...` (see `.env.example`).
2. `cd backend && uv sync`, `cd my-copilot-app && npm install`, `cd autorecorder && npm ci`, then `bash start-all.sh`.
3. Open http://localhost:5300 (quickstart) or http://localhost:5300/<route>.
4. Probe pages headless: `cd autorecorder && npx tsx ../.qa/tools/probe.mts <page-id>...`; film a working page: `npm run record -- --pages=<page-id>`.
