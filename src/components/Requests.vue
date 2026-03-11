<script setup>
import { ref } from "vue";
import FileRow from "./FileRow.vue";

defineProps({});
</script>

<template>
  <div>
    <FileRow fileName="Fichier01" />
    <FileRow fileName="Fichier02" />
    <FileRow fileName="Fichier03" />
    <FileRow fileName="Fichier04" />
    <FileRow fileName="Fichier05" />
    <FileRow fileName="Fichier06" />
    <FileRow fileName="Fichier07" />
    <FileRow fileName="Fichier08" />
  </div>
</template>

<style scoped></style>
