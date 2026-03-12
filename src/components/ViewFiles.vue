<script setup>
import { ref } from "vue";
import Searchbar from "./basics/Searchbar.vue";
import Table from "./basics/Table.vue";
import FileRow from "./FileRow.vue";
import filesData from "../data/files.json";

defineProps({});

const searchQuery = ref("");
const isSearching = ref(false);
const files = ref(filesData);

const columns = [
  { key: "number", label: "Numéro" },
  { key: "title", label: "Titre" },
  { key: "creationDate", label: "Date de création" },
  { key: "type", label: "Type" },
];

const handleSearch = (query) => {
  searchQuery.value = query;
  isSearching.value = query.trim().length > 0;
};
</script>

<template>
  <div class="flex flex-col w-full gap-4">
    <!--SEARCH BAR-->
    <div class="w-full">
      <Searchbar @search="handleSearch" />
    </div>

    <!--FILTERS-->
    <div v-if="!isSearching" class="flex gap-4 w-full">
      <div
        class="flex-1 bg-white border border-gray-200 rounded-lg p-4 shadow hover:shadow-md transition-shadow"
      >
        <h2 class="text-lg font-bold text-gray-900 mb-2">Médical</h2>
        <p class="text-gray-600">21 fichiers</p>
      </div>
      <div
        class="flex-1 bg-white border border-gray-200 rounded-lg p-4 shadow hover:shadow-md transition-shadow"
      >
        <h2 class="text-lg font-bold text-gray-900 mb-2">Juridique</h2>
        <p class="text-gray-600">14 fichiers</p>
      </div>
      <div
        class="flex-1 bg-white border border-gray-200 rounded-lg p-4 shadow hover:shadow-md transition-shadow"
      >
        <h2 class="text-lg font-bold text-gray-900 mb-2">Financier</h2>
        <p class="text-gray-600">7 fichiers</p>
      </div>
    </div>

    <!--FILES TABLE-->
    <div v-if="!isSearching" class="w-full">
      <Table
        :columns="columns"
        :rows="files"
        :rowComponent="FileRow"
        rowKey="number"
      />
    </div>

    <!--SEARCH RESULTS-->
    <div v-if="isSearching" class="flex flex-col w-full gap-4">
      <h2 class="text-2xl font-bold text-gray-900">
        Résultats pour "{{ searchQuery }}"
      </h2>
      <div class="bg-white border border-gray-200 rounded-lg p-4 shadow">
        <h3 class="text-lg font-bold text-gray-900 mb-2">Rapport médical</h3>
        <p class="text-gray-600">
          Résumé des parties du documents qui sont pertinentes pour la recherche
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
