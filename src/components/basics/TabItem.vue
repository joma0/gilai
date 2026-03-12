<script setup>
import { ref } from "vue";

defineProps({
  label: String,
  isActive: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["click"]);

const handleClick = () => {
  emit("click");
};
</script>

<template>
  <button
    @click="handleClick"
    :class="[
      'px-4 py-2 font-medium transition-colors duration-200 border-b-2',
      isActive
        ? 'border-[var(--primary-color)] text-[var(--primary-color)] bg-blue-50'
        : 'border-transparent text-gray-600 bg-white hover:text-gray-900',
    ]"
  >
    {{ label }}
  </button>
</template>

<style scoped></style>
