<script setup>
import { ref } from "vue";
import DashboardSection from "./DashboardSection.vue";

defineProps({});
</script>

<template>
  <div class="w-full grid grid-cols-4 gap-4">
    <div class="col-span-4">
      <DashboardSection title="Résumé de la demande" />
    </div>
    <div class="col-span-4">
      <DashboardSection title="Points d'attention particuliers" />
    </div>
    <div class="col-span-2">
      <DashboardSection title="Dernières activités" />
    </div>
    <div class="col-span-2">
      <DashboardSection title="Informations médicales" />
    </div>
    <div class="col-span-4">
      <DashboardSection title="Informations juridiques" />
    </div>
  </div>
</template>

<style scoped></style>
