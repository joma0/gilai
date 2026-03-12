<script setup>
defineProps({
  label: {
    type: String,
    default: "Bouton",
  },
  variant: {
    type: String,
    default: "solid",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["click"]);
</script>

<template>
  <button
    :disabled="disabled"
    @click="emit('click')"
    :class="[
      'px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors duration-150 cursor-pointer',
      disabled
        ? 'bg-gray-400 cursor-not-allowed opacity-60'
        : variant === 'outline'
          ? 'bg-white border-2 border-[var(--primary-color)] text-[var(--primary-color)] hover:brightness-110'
          : 'text-white border-transparent [background-color:var(--primary-color)] hover:brightness-110',
    ]"
  >
    {{ label }}
  </button>
</template>

<style scoped></style>
