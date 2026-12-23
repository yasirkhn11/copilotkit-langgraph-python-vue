# Findings: CopilotKit docs, LangGraph (Python) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/langgraph-python (Vue 3 + Vite frontend, LangGraph Python backend). Page statuses come from the team doc (2-shared/team-doc/team-testing-doc.docx, "Guides (Vue) - LangGraph"); this file gives each ❌/⚠️ page's reason.
Stack: @copilotkit/vue 1.90.2, @copilotkit/runtime 1.90.2, @ag-ui/client 1.0.5, vue 3.5.45, vite 8.4.0; langgraph 1.2.24, langchain 1.5.2, ag-ui-langgraph 0.1.0, copilotkit (Python) 0.1.97, langgraph-cli 0.4.44, fastapi 0.165.0; Python 3.13, Node 26.7.0; Microsoft Windows 11. Docs snapshot 2026-12-23.

## Dev blockers

### [Pausing the Agent for Input](https://docs.copilotkit.ai/vue/langgraph-python/human-in-the-loop/useInterrupt) · [Headless Interrupts](https://docs.copilotkit.ai/vue/langgraph-python/human-in-the-loop/headless)
**#3 The interrupt code is missing from the backend.**
- **Doc:** both pages show the Vue `useInterrupt` code and an `agent.py` that only reads `copilotkit.actions`. Neither shows a graph node that calls `interrupt(...)`.
- **Result:** the frontend waits for an interrupt that no documented agent sends. A reader has to write the backend by guesswork.

### [Sub-agents](https://docs.copilotkit.ai/vue/langgraph-python/multi-agent/subagents)
**#5 The frontend code is in Next.js (React), not Vue.**
- **Doc:** the page's delegation-log UI is React/Next.js code; there is no Vue version.
- **Result:** the main feature (the live delegation log) can't be built from the page in a Vue app.

## Minor notes

- **#1** Quickstart (⚠️): the runtime file (`server.ts`) registers a `BuiltInAgent`, not a LangGraph agent; the harness connects the React LangGraph quickstart's `main.py` instead.
- **#2** Frontend Tools (⚠️): the page's backend code is missing.
- **#4** Governed Action Approval UI (⚠️): the Human-in-the-Loop backend code is missing; the frontend tools code was used.
- **#6** Components as Tools: the Vue page is missing the backend `getWeather` tool; the React page's was used.
- **#7** Agent Read-Only Context: the backend code is missing; the frontend tools code was used.
- **#8** WebMCP: `searchOrders()` and `deleteOrder()` are never defined; the `tsx` blocks and `<RouterView />` assume React / vue-router.
- **#9** useInterrupt: `lookupUserDepartment()` is never defined.
- The team doc also lists Custom Graph, Prebuilt agent, Subgraphs, Configurable and Guardrails (❌: React/Next.js or missing frontend). None of them is in the current Vue sidebar, so they are out of scope (QA-RULES §9).

## Build-only

- None logged.
