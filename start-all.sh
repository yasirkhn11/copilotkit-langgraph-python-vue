#!/usr/bin/env bash
# HARNESS: starts LangGraph (Python) + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8371 agent for the guide pages (backend/main.py; the Vue quickstart shows no Python agent, FINDINGS.md #1)
#   8372-8379 page agents (see the PAGE AGENTS block below)
#   8370 runtime (my-copilot-app/server.openai.ts; doc: 8200), one runtime per path prefix
#   8375 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5300 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run main.py > ../logs/backend-8371.log 2>&1) &  # quickstart agent (LangGraph, FastAPI tab)
WITH=; case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) WITH="--with colorama" ;; esac
(cd backend/a && uv run --project .. $WITH langgraph dev --port 8372 --no-browser > ../../logs/backend-8372.log 2>&1) &  # chat pages
(cd backend/b && uv run --project .. $WITH langgraph dev --port 8374 --no-browser > ../../logs/backend-8374.log 2>&1) &  # genui pages
(cd backend/c && uv run --project .. $WITH langgraph dev --port 8376 --no-browser > ../../logs/backend-8376.log 2>&1) &  # shared state, HITL, sub-agents
cd my-copilot-app
(PORT=8370 npx tsx server.openai.ts > ../logs/runtime-8370.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8375 via the doc's PORT override
(PORT=8375 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8375.log 2>&1) &
(npm run dev > ../logs/vite-5300.log 2>&1) &
wait
