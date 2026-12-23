<script setup lang="ts">
// HARNESS: the page's untitled `ts` block ("Resolving a LangGraph interrupt from a button"), mounted beside AgentTrigger.
import { useInterrupt } from "@copilotkit/vue/v2"; // ADDED: the block uses useInterrupt with no import

const { slotProps } = useInterrupt({
  agentId: "sales",
  renderInChat: false,
});

async function approve() {
  await slotProps.value?.resolve({ approved: true });
}
</script>

<template>
  <!-- ADDED: the block defines approve() but no UI calls it; a button shown while an interrupt is pending -->
  <button v-if="slotProps" @click="approve">Approve</button>
</template>
