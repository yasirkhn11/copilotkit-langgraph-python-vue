<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentTrigger from "../components/chat/AgentTrigger.vue";
import InterruptApprove from "../components/chat/InterruptApprove.vue"; // HARNESS: the page's useInterrupt block (InterruptApprove.vue)
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8370 /programmatic-control registers "sales" -> backend/pages_chat.py -->
  <CopilotKitProvider runtime-url="http://localhost:8370/programmatic-control/api/copilotkit">
    <AgentTrigger />
    <InterruptApprove /> <!-- HARNESS: the page's useInterrupt block -->
  </CopilotKitProvider>
</template>
