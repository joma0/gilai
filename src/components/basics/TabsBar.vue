<script setup>
import { ref } from "vue";
import TabItem from "./TabItem.vue";

const activeTab = ref(0);
const emit = defineEmits(["tab-change"]);

const handleTabClick = (index) => {
  activeTab.value = index;
  emit("tab-change", index);
};

const tabs = [
  "Vue globale",
  "Demandes",
  "Journalisations",
  "Décisions",
  "Intervenants",
  "Mandants",
  "Envois à exécuter",
  "Factures",
  "Documents GED",
];
</script>

<template>
  <div class="flex gap-2 mt-4">
    <TabItem
      v-for="(label, index) in tabs"
      :key="index"
      :label="label"
      :isActive="activeTab === index"
      @click="handleTabClick(index)"
    />
  </div>
</template>

<style scoped></style>
