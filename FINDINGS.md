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

### [State Rendering](https://docs.copilotkit.ai/vue/langgraph-python/generative-ui/state-rendering) (new break)
**#10 The progress panel reads state the page's agent never writes.**
- **Doc:** `ResearchProgress.vue` renders `state.status`, `state.draft`, `state.completed`, `state.total` of agent `researcher`; the page's Python is an `observed_steps` fragment and `shared_state_streaming.py`, which writes `document`.
- **Result:** the agent runs and the panel stays on "Idle" with no draft. Failed in 2 probes; the team doc had it ✅.

### [Render agent state in your app](https://docs.copilotkit.ai/vue/langgraph-python/shared-state/rendering-in-app) (new break)
**#11 No agent on the page updates the canvas items.**
- **Doc:** `Canvas.vue` renders `state.items` and the page's check step asks the agent to mark an item done; the page shows no agent and no tool that writes `items`.
- **Result:** the agent answers "Marked the prototype item as done." and the item stays open. Failed in 2 probes; the team doc had it ✅.

## Minor notes

- **#1** Quickstart (⚠️): the runtime file (`server.ts`) registers a `BuiltInAgent`, not a LangGraph agent; the harness connects the React LangGraph quickstart's `main.py` instead.
- **#2** Frontend Tools (⚠️): the page's backend code is missing.
- **#4** Governed Action Approval UI (⚠️): the Human-in-the-Loop backend code is missing; the frontend tools code was used.
- **#6** Components as Tools: the Vue page is missing the backend `getWeather` tool; the React page's was used.
- **#7** Agent Read-Only Context: the backend code is missing; the frontend tools code was used.
- **#8** WebMCP: `searchOrders()` and `deleteOrder()` are never defined; the `tsx` blocks and `<RouterView />` assume React / vue-router.
- **#9** useInterrupt: `lookupUserDepartment()` is never defined.
- State Streaming: the document streams into the panel, but the agent posts no chat reply, so the recorder's take ends with "nothing rendered"; the page works by hand (harness only).
- The team doc also lists Custom Graph, Prebuilt agent, Subgraphs, Configurable and Guardrails (❌: React/Next.js or missing frontend). None of them is in the current Vue sidebar, so they are out of scope (QA-RULES §9).

## Build-only

- None logged.
