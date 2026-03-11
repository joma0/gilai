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

<style scoped>
#layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
}
/* HEADER */

#headerContainer {
  background-color: green;
  display: flex;
  justify-content: flex-end;
  width: 100%;
}

/* DASHBOARD */

#dashboardContainer {
  background-color: grey;
  width: 100%;
  flex: 1;
}

/* CHAT */

#chatContainer {
  width: 100%;
  border-top: 1px solid #ccc;
  background: white;
  overflow: auto;
}
</style>
