<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingChat from "./components/MeetingChat.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8370 /use-interrupt registers "gen-ui-interrupt" -->
  <CopilotKitProvider runtime-url="http://localhost:8370/use-interrupt/api/copilotkit">
    <MeetingChat />
  </CopilotKitProvider>
</template>
