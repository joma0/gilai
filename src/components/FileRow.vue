<script setup>
defineProps({
  number: Number,
  title: String,
  creationDate: String,
  type: String,
});
</script>

<template>
  <tr
    class="bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors"
  >
    <td class="px-4 py-3 text-gray-800 font-medium">{{ number }}</td>
    <td class="px-4 py-3 text-gray-800">{{ title }}</td>
    <td class="px-4 py-3 text-gray-700">
      {{ creationDate ? new Date(creationDate).toLocaleDateString() : "-" }}
    </td>
    <td class="px-4 py-3">
      <span
        v-if="type"
        :class="[
          'px-3 py-1 rounded-full text-xs font-medium',
          type === 'rapport médical'
            ? 'bg-blue-100 text-blue-800'
            : type === 'facture'
              ? 'bg-green-100 text-green-800'
              : type === 'recours'
                ? 'bg-red-100 text-red-800'
                : type === 'rapport juridique'
                  ? 'bg-purple-100 text-purple-800'
                  : type === 'audition'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800',
        ]"
      >
        {{ type }}
      </span>
    </td>
  </tr>
</template>

<style scoped></style>
