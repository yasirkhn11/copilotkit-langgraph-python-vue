// HARNESS: the page's two untitled `ts` blocks ("Multiple interrupts" and "Preprocess with handler"), in doc order.
// HARNESS: reference only, not imported or mounted: they are variants of the MeetingChat demo, and extra useInterrupt calls on the same agent would change it.
import { useInterrupt } from "@copilotkit/vue/v2"; // ADDED: the blocks use useInterrupt with no import

// The LangGraph adapter sends the interrupt value as a JSON string.
function readValue(value: unknown): Record<string, unknown> {
  if (typeof value !== "string") return (value ?? {}) as Record<string, unknown>;
  try {
    return JSON.parse(value) as Record<string, unknown>;
  } catch {
    return {};
  }
}

useInterrupt({
  agentId: "gen-ui-interrupt",
  enabled: (event) => readValue(event.value).type === "ask",
});

useInterrupt({
  agentId: "gen-ui-interrupt",
  enabled: (event) => readValue(event.value).type === "approval",
});

const lookupUserDepartment = async () => "sales"; // ADDED: lookupUserDepartment() is never defined on the page (reader's own app function); trivial stub

const { slotProps } = useInterrupt({
  agentId: "gen-ui-interrupt",
  renderInChat: false,
  handler: async ({ event, resolve }) => {
    const department = await lookupUserDepartment();
    // readValue is the helper from the previous sample.
    const required = readValue(event.value).accessDepartment;

    if (required === department || department === "admin") {
      await resolve({ code: "AUTH_BY_DEPARTMENT" });
      return;
    }

    return { department };
  },
});
