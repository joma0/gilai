<script setup>
defineProps({
  columns: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    required: true,
  },
  rowComponent: {
    type: Object,
    required: true,
  },
  rowKey: {
    type: String,
    default: "id",
  },
});

defineEmits(["rowClick"]);
</script>

<template>
  <div class="w-full overflow-x-auto">
    <table class="w-full border-collapse bg-white shadow rounded-lg">
      <thead>
        <tr class="bg-gray-100 border-b border-gray-300">
          <th
            v-for="column in columns"
            :key="column.key"
            :class="[
              'px-4 py-3 text-sm font-bold text-gray-900',
              column.align === 'center' ? 'text-center' : 'text-left',
            ]"
          >
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <component
          :is="rowComponent"
          v-for="row in rows"
          :key="row[rowKey]"
          v-bind="row"
          @rowClick="$emit('rowClick', $event)"
        />
      </tbody>
    </table>
  </div>
</template>

<style scoped></style>
