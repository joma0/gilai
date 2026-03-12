import { createRouter, createWebHistory } from "vue-router";
import PageRecord from "../pages/PageRecord.vue";
import PageRequest from "../pages/PageRequest.vue";

const routes = [
  {
    path: "/",
    name: "record",
    component: PageRecord,
  },
  {
    path: "/request/:id",
    name: "request",
    component: PageRequest,
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
