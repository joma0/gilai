<script setup>
import { ref } from "vue";
import DashboardSection from "./DashboardSection.vue";

defineProps({});
</script>

<template>
  <div></div>
  <DashboardSection title="Dernières activités" />
  <DashboardSection title="Informations médicales" />
  <DashboardSection title="Informations juridiques" />
</template>

<style scoped></style>
