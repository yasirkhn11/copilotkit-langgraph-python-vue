# LangGraph (Python) + vue harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + LangGraph (Python) (vue): https://docs.copilotkit.ai/vue/langgraph-python. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **5300**: frontend (Vite)
  - **8370**: runtime (my-copilot-app/server.openai.ts, one runtime per path prefix)
  - **8371**: quickstart agent (backend/main.py, the React LangGraph quickstart's FastAPI main.py)
  - **8372**: page agents: chat (backend/a, langgraph dev)
  - **8374**: page agents: generative UI (backend/b, langgraph dev)
  - **8375**: the Vue quickstart's own server.ts (quickstart route only)
  - **8376**: page agents: shared state, state rendering, HITL, sub-agents (backend/c, langgraph dev)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Copied from openai-agents-python/vue: the Vue guide pages share their frontend snippets; the agents are LangGraph (Python), served over AG-UI with ag-ui-langgraph.
- Status of every page comes from the team doc (2-shared/team-doc/team-testing-doc.docx, "Guides (Vue) - LangGraph", LangGraph.python column).
- The doc's ports 5173 / 8200 / 8000 are overridden. Page agents take 8372–8379; the runtime is one CopilotRuntime per path prefix (`/<page>/api/copilotkit`).
- Env files: `backend/.env` (`OPENAI_API_KEY`), `my-copilot-app/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`).
- `vite` dev never type-checks: `vue-tsc` / `vite build` errors are build-only findings.
- Backends are LangGraph Python (copied from langgraph-python/react/backend): the quickstart agent is the React quickstart's FastAPI main.py; page graphs run under `langgraph dev`.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
