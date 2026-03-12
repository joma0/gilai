<script setup>
import { ref } from "vue";
import Button from "./Button.vue";

defineProps({});

const searchInput = ref("");
const emit = defineEmits(["search"]);

const handleSearch = () => {
  emit("search", searchInput.value);
};
</script>
<template>
  <div class="w-full">
    <div class="relative flex items-center">
      <input
        v-model="searchInput"
        class="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-3 pr-28 py-3 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
        placeholder="Entrez un ou plusieurs mots-clé"
        @keyup.enter="handleSearch"
      />
      <div class="absolute right-1 flex items-center">
        <Button label="Search" @click="handleSearch" />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
