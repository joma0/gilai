<script setup>
import { ref } from "vue";

defineProps({
  fileName: String,
});
</script>

<template>
  <div
    class="bg-white border border-gray-300 rounded px-4 py-3 mb-2 hover:bg-gray-50 transition-colors"
  >
    <p class="text-gray-800">{{ fileName }}</p>
  </div>
</template>

<style scoped></style>
