<script setup>
import { ref } from "vue";
import Searchbar from "./basics/Searchbar.vue";
import RequestRow from "./RequestRow.vue";
import Table from "./basics/Table.vue";
import requestsData from "../data/requests.json";
import { useRouter } from "vue-router";

const router = useRouter();

defineProps({});

const searchQuery = ref("");
const isSearching = ref(false);
const requests = ref(requestsData);

const columns = [
  { key: "number", label: "Numéro" },
  { key: "title", label: "Titre" },
  { key: "depositDate", label: "Date de dépôt" },
  { key: "closureDate", label: "Date de clôture" },
  { key: "inCharge", label: "En charge" },
  { key: "status", label: "Statut" },
  { key: "urgent", label: "Urgent", align: "center" },
];

const handleSearch = (query) => {
  searchQuery.value = query;
  isSearching.value = query.trim().length > 0;
};

const handleRowClick = (request) => {
  console.log("Ligne cliquée :", request);
  router.push(`/request/${request.number}`);
};
</script>

<template>
  <div class="flex flex-col w-full gap-4">
    <!--SEARCH BAR-->
    <div class="w-full">
      <Searchbar @search="handleSearch" />
    </div>

    <!--REQUESTS TABLE-->
    <div v-if="!isSearching" class="w-full">
      <Table
        :columns="columns"
        :rows="requests"
        :rowComponent="RequestRow"
        rowKey="personId"
        @rowClick="handleRowClick"
      />
    </div>

    <!--SEARCH RESULTS-->
    <div v-if="isSearching" class="flex flex-col w-full gap-4">
      <h2 class="text-2xl font-bold text-gray-900">
        Résultats pour "{{ searchQuery }}"
      </h2>
      <div class="bg-white border border-gray-200 rounded-lg p-4 shadow">
        <h3 class="text-lg font-bold text-gray-900 mb-2">Fichier04</h3>
        <p class="text-gray-600">
          Résumé des parties du documents qui sont pertinentes pour la recherche
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
