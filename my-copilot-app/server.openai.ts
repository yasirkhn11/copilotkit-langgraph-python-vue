// HARNESS: the Vue quickstart's server.ts registers a BuiltInAgent, not a LangGraph agent (team doc). This is that
// server.ts (createCopilotNodeListener) with the harness's LangGraph agents in place of BuiltInAgent, one CopilotRuntime
// per path prefix:
//   /api/copilotkit            -> guide agent (backend/c frontend_tools.py graph, 8376)
//   /<page>/api/copilotkit     -> LangGraph page graphs (backend/a, b, c under langgraph dev; RUNTIMES below)
// Port 8370 (doc: 8200, QA-RULES §4).
import { createServer } from "node:http";
import { agentFor } from "./lg"; // HARNESS: LangGraphAgent for "<url>#<graphId>", HttpAgent otherwise
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { chatListeners } from "./server.chat"; // HARNESS (chat pages): their runtimes, see server.chat.ts

// HARNESS: pages that show no agent of their own run on the HITL page's frontend_tools.py graph (CopilotKitMiddleware,
// receives frontend tools), langgraph dev on 8376. The quickstart route keeps its own server.ts (8375).
const AGENT_URL = process.env.AGENT_URL ?? "http://localhost:8376#frontend_tools_c";

// HARNESS (genui): extra CopilotRuntime options per prefix (MCP Apps / A2UI blocks from the docs).
function runtimeFor(url: string, extra: Record<string, unknown> = {}) {
  return new CopilotRuntime({
    ...extra,
    agents: {
      // HARNESS: the landing page registers "openai_agent"; CopilotChat uses "default", so register both.
      default: agentFor(url),
      openai_agent: agentFor(url),
      // HARNESS: Shared State uses agentId "workspace", State Streaming "writer"; same agent under those names.
      workspace: agentFor(url),
      writer: agentFor(url),
      // HARNESS (genui): State Rendering uses agentId "researcher".
      researcher: agentFor(url),
      // HARNESS (genui): A2UI Fixed Schema registers its agent as "a2ui-fixed-schema".
      "a2ui-fixed-schema": agentFor(url),
      // HARNESS: useInterrupt / Headless Interrupts register "gen-ui-interrupt" / "interrupt-headless"; neither page
      // shows a backend graph that calls interrupt() (FINDINGS), so both run on the quickstart agent.
      "gen-ui-interrupt": agentFor(url),
      "interrupt-headless": agentFor(url),
    },
  });
}

// prefix -> agent target: "<langgraph dev url>#<graphId>" or a plain AG-UI URL.
const RUNTIMES: Record<string, string> = {
  "": AGENT_URL,
  // HARNESS (interact pages): LangGraph graphs from backend/c (langgraph dev, 8376)
  "/shared-state": "http://localhost:8376#shared_state_read_write",
  "/shared-state-streaming": "http://localhost:8376#shared_state_streaming",
  "/hitl": "http://localhost:8376#hitl_in_chat",
  "/subagents": "http://localhost:8376#subagents",
  "/use-interrupt": AGENT_URL, // HARNESS: no interrupt graph on the page
  "/headless-interrupts": AGENT_URL, // HARNESS: no interrupt graph on the page
};

// HARNESS (genui): LangGraph graphs from backend/b (8374); State Rendering on backend/c, Reasoning on backend/a; MCP Apps on the quickstart agent.
Object.assign(RUNTIMES, {
  "/tool-rendering": "http://localhost:8374#tool_rendering",
  "/state-rendering": "http://localhost:8376#shared_state_streaming",
  "/reasoning": "http://localhost:8372#reasoning_agent",
  "/mcp-apps": AGENT_URL,
  "/a2ui": AGENT_URL,
  "/a2ui-fixed": "http://localhost:8374#a2ui_fixed",
});
const RUNTIME_OPTIONS: Record<string, Record<string, unknown>> = {};
// doc (MCP Apps, server.ts), the mcpApps block verbatim except the url. The doc's `agents: { default: agent }`
// uses an `agent` it never defines: the HttpAgent from runtimeFor() stands in.
RUNTIME_OPTIONS["/mcp-apps"] = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // HARNESS: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};

// doc (A2UI, "Enable on the runtime without a catalog"): `a2ui: { injectA2UITool: true }` (agents: the HttpAgent;
// the doc's `runner: new InMemoryAgentRunner()` is the runtime default). A2UI and Dynamic Schema both use it:
// their only provider code is React (`<CopilotKit a2ui={{ catalog }}>`), with no Vue equivalent.
RUNTIME_OPTIONS["/a2ui"] = { a2ui: { injectA2UITool: true } };
// doc (A2UI Fixed Schema, "Registering the runtime"), verbatim block.
RUNTIME_OPTIONS["/a2ui-fixed"] = { a2ui: { injectA2UITool: false, agents: ["a2ui-fixed-schema"] } };

const listeners = Object.entries(RUNTIMES)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, url]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime: runtimeFor(url, RUNTIME_OPTIONS[prefix]),
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

listeners.unshift(...chatListeners); // HARNESS (chat pages): before the "" fallback

const port = Number(process.env.PORT ?? 8370);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
