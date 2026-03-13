<script setup>
import { ref } from "vue";
import ViewDashboard from "../components/ViewDashboard.vue";
import TabsBar from "../components/basics/TabsBar.vue";
import ViewRequests from "../components/ViewRequests.vue";
import ViewFiles from "../components/ViewFiles.vue";
import Button from "../components/basics/Button.vue";

const chatOpen = ref(false);
const notesOpen = ref(false);
const activeTab = ref(0);

const handleTabChange = (index) => {
  activeTab.value = index;
};

const toggleChat = () => {
  chatOpen.value = !chatOpen.value;
};

const closeChat = () => {
  chatOpen.value = false;
};

const toggleNotes = () => {
  notesOpen.value = !notesOpen.value;
};

const closeNotes = () => {
  notesOpen.value = false;
};
</script>

<template>
  <div class="flex flex-col w-full h-screen">
    <!--HEADER-->
    <div class="w-full flex justify-start items-start p-4 border-b">
      <div class="text-left">
        <h2 class="text-3xl font-bold">Martin DUPONT</h2>
        <h2 class="text-xl text-gray-600">756.xxxx.xxxx.xx</h2>
        <TabsBar @tab-change="handleTabChange" />
      </div>
    </div>

    <!--MAIN CONTENT AREA-->
    <div class="flex flex-1 overflow-hidden">
      <!--ZONE NAVIGATION-->
      <div
        :class="[
          'flex justify-start items-start p-4 overflow-auto transition-all duration-300',
          chatOpen ? 'w-2/3 bg-white' : 'w-full bg-white',
        ]"
      >
        <ViewDashboard v-if="activeTab === 0" />
        <ViewRequests v-else-if="activeTab === 1" />
        <ViewFiles v-else-if="activeTab === 8" />
      </div>

      <!--CHAT DIALOG-->
      <div
        v-if="chatOpen"
        class="w-1/3 bg-white border-l border-gray-300 overflow-auto flex flex-col h-full shadow-lg"
      >
        <div
          class="flex justify-between items-center p-4 border-b border-gray-200"
        >
          <h3 class="text-lg font-bold text-gray-900">Assistant</h3>
          <button
            @click="closeChat"
            class="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        <div class="flex-1 p-4">
          <div
            class="p-4 w-max text-white bg-[var(--primary-color)] rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
          >
            Bonjour, comment puis-je vous aider ?
          </div>
        </div>
        <div class="p-4 border-t border-gray-200">
          <input
            type="text"
            placeholder="Écrivez un message..."
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
        </div>
      </div>

      <!--NOTES DIALOG-->
      <div
        v-if="notesOpen"
        class="w-1/3 bg-white border-l border-gray-300 overflow-auto flex flex-col h-full shadow-lg"
      >
        <div
          class="flex justify-between items-center p-4 border-b border-gray-200"
        >
          <h3 class="text-lg font-bold text-gray-900">Notes</h3>
          <button
            @click="closeNotes"
            class="text-gray-500 hover:text-gray-700 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        <div class="flex-1 p-4 text-gray-600">Contenu des notes</div>
        <div class="p-4 border-t border-gray-200">
          <input
            type="text"
            placeholder="Nouvelle note"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          />
        </div>
      </div>
    </div>

    <!--FLOATING CHAT BUTTON-->
    <button
      v-if="!chatOpen"
      @click="toggleChat"
      class="fixed bottom-6 right-6 [background-color:var(--primary-color)] hover:brightness-110 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200 text-m font-bold z-40"
    >
      Assistant
    </button>
    <button
      v-if="!notesOpen"
      @click="toggleNotes"
      class="fixed bottom-24 right-6 [background-color:var(--primary-color)] hover:brightness-110 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200 text-m font-bold z-40"
    >
      Notes
    </button>
  </div>
</template>

<style scoped></style>
