<script setup>
import { ref } from "vue";
import Dashboard from "../components/Dashboard.vue";

defineProps({
  name: String,
  number: String,
});

const chatOpen = ref(true);
</script>

<template>
  <div id="layout">
    <div id="headerContainer">
      <h1>{{ name }}</h1>
      <h2>{{ number }}</h2>
    </div>

    <div id="dashboardContainer">
      <Dashboard />
    </div>
    <div id="chatContainer" v-if="chatOpen">Chat</div>
  </div>
</template>

<style scoped></style>
