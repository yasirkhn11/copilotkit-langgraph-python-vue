<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessInterruptPanel from "./components/HeadlessInterruptPanel.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8370 /headless-interrupts registers "interrupt-headless" -->
  <CopilotKitProvider runtime-url="http://localhost:8370/headless-interrupts/api/copilotkit">
    <HeadlessInterruptPanel />
  </CopilotKitProvider>
</template>
