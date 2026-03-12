<script setup>
import { ref } from "vue";

const props = defineProps({
  personId: Number,
  number: Number,
  title: String,
  depositDate: String,
  closureDate: String,
  inCharge: String,
  status: String,
  urgent: Boolean,
});

const emit = defineEmits(["rowClick"]);

const handleClick = () => {
  emit("rowClick", props);
};
</script>

<template>
  <tr
    @click="handleClick"
    class="bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors"
  >
    <td class="px-4 py-3 text-gray-800 font-medium">{{ number }}</td>
    <td class="px-4 py-3 text-gray-800">{{ title }}</td>
    <td class="px-4 py-3 text-gray-700">
      {{ depositDate ? new Date(depositDate).toLocaleDateString() : "-" }}
    </td>
    <td class="px-4 py-3 text-gray-700">
      {{ closureDate ? new Date(closureDate).toLocaleDateString() : "-" }}
    </td>
    <td class="px-4 py-3 text-gray-800">{{ inCharge }}</td>
    <td class="px-4 py-3">
      <span
        :class="[
          'px-3 py-1 rounded-full text-sm font-medium',
          status === 'approved'
            ? 'bg-green-100 text-green-800'
            : status === 'denied'
              ? 'bg-red-100 text-red-800'
              : 'bg-yellow-100 text-yellow-800',
        ]"
      >
        {{
          status === "approved"
            ? "Approuvé"
            : status === "denied"
              ? "Refusé"
              : "En cours"
        }}
      </span>
    </td>
    <td class="px-4 py-3 text-center">
      <span v-if="urgent" class="text-red-600 font-bold text-lg">⚠️</span>
      <span v-else class="text-gray-400">-</span>
    </td>
  </tr>
</template>

<style scoped></style>
