<script setup>
import { ref } from "vue";

defineProps({
  title: String,
});
</script>

<template>
  <div
    class="w-full bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow"
  >
    <h2 class="text-xl font-bold text-gray-900 mb-4">{{ title }}</h2>
    <p class="text-gray-600 text-base leading-relaxed">Contenu de la section</p>
  </div>
</template>

<style scoped></style>
