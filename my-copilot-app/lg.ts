// HARNESS: the Vue LangGraph pages show no runtime for a LangGraph agent (the quickstart's server.ts registers a
// BuiltInAgent). The page agents run under `langgraph dev` (backend/a, b, c on 8372 / 8374 / 8376), so a target
// "<deploymentUrl>#<graphId>" becomes the LangGraphAgent the React LangGraph pages use; a plain URL stays an AG-UI
// HttpAgent (the quickstart agent, backend/main.py on 8371).
import { HttpAgent } from "@ag-ui/client";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

export function agentFor(target: string) {
  const [deploymentUrl, graphId] = target.split("#");
  return graphId ? new LangGraphAgent({ deploymentUrl, graphId }) : new HttpAgent({ url: target });
}
