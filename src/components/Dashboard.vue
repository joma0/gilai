<script setup>
import { ref } from "vue";
import DashboardSection from "./DashboardSection.vue";

defineProps({});
</script>

<template>
  <div></div>
  <DashboardSection title="Dernières activités" />
  <DashboardSection title="Informations médicales" />
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
