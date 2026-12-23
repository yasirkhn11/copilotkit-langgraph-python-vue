/**
 * One entry per tested doc page of https://docs.copilotkit.ai/vue/langgraph-python, in the order the
 * clips are numbered. docUrl, demoUrl and the filename are derived from project.config.ts.
 * One Vite app (5300), one root per route (my-copilot-app/src/App.vue). Quickstart: its own server.ts verbatim
 * (BuiltInAgent, 8375). Other pages: my-copilot-app/server.openai.ts (8370), HttpAgents to this repo's Python
 * agents (8371 agent, 8372-8379 page agents). The Vue quickstart never connects an OpenAI Agents SDK agent
 * (FINDINGS.md #1), so that wiring is harness code.
 * Pages are grouped in pages-chat.ts, pages-genui.ts and pages-interact.ts (id = assignment.json pages[].id,
 * route = App.vue route).
 */
import { definePages } from '../core/types';
import { PAGES_CHAT } from './pages-chat';
import { PAGES_GENUI } from './pages-genui';
import { PAGES_INTERACT } from './pages-interact';

export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart',
    name: 'Quickstart (Vue)',
    videoName: 'Quickstart',
    docPath: '',
    route: '/',
    ideFile: 'my-copilot-app/VERSIONS.md',
    startLine: 6,
    endLine: 20,
    extraTabs: [
      { filePath: 'my-copilot-app/server.ts', startLine: 1, endLine: 26 },
      { filePath: 'my-copilot-app/src/main.ts', startLine: 1, endLine: 5 },
      { filePath: 'my-copilot-app/src/pages/QuickstartApp.vue', startLine: 1, endLine: 15 },
    ],
    prompt: 'Tell me in one sentence what this app can do.',
    waitAfterPromptMs: 3000,
  },
  ...PAGES_CHAT,
  ...PAGES_GENUI,
  ...PAGES_INTERACT,
]);
