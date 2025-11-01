import { createRouter, createWebHistory } from "vue-router";
import Chat from "@/components/chat/chat.vue";
import Dashboard from "@/components/dashboard/Dashboard.vue";
import Profile from "@/components/update-profil/Profile.vue";
import Historique from "@/components/historique/historique.vue";


const routes = [
    { path: "/", redirect: "/dashboard" }, // redirection par défaut
    { path: "/dashboard", component: Dashboard },
    { path: "/history", component: Historique },
    { path: "/chat", component: Chat },
    { path: "/profile", component: Profile },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
