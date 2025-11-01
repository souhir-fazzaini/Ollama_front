<template>
  <div class="layout">
    <Sidebar />
    <main class="content">
      <h2>📜 Historique des conversations</h2>

      <ul class="history-list">
        <li
            v-for="item in history"
            :key="item.id"
            class="history-item"
        >
          <h3>{{ item.question }}</h3>
          <p class="date">{{ formatDate(item.created_at) }}</p>
          <p class="answer">{{ item.answer }}</p>
        </li>
      </ul>
    </main>
  </div>
</template>

<script>
import { onMounted, ref } from "vue";
import Sidebar from "@/components/sidebar/sidebarbox.vue";

export default {
  name: "HistoryList",
  components: { Sidebar },
  setup() {
    const history = ref([]);

    const formatDate = (ts) =>
        ts ? new Date(ts).toLocaleString() : "Date inconnue";

    const loadHistory = async () => {
      try {
        const res = await fetch("http://localhost:5001/history/history");
        if (!res.ok) throw new Error("Erreur réseau");
        history.value = await res.json();
      } catch (err) {
        console.error("Erreur lors du chargement :", err);
      }
    };

    onMounted(loadHistory);

    return {
      history,
      formatDate,
    };
  },
};
</script>

<style scoped>
/* Layout global */
.layout {
  display: flex;
  height: 100vh;
  width: 100%;
  font-family: Arial, sans-serif;
}

.content {
  flex: 1;
  background: #f3f4f6;
  padding: 30px;
  overflow-y: auto;
}

h2 {
  text-align: center;
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #111827;
}

/* Liste scrollable */
.history-list {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 70vh;
  overflow-y: auto;
}

/* Barre de scroll */
.history-list::-webkit-scrollbar {
  width: 6px;
}
.history-list::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

/* Éléments */
.history-item {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  margin-bottom: 15px;
  transition: background 0.2s, transform 0.1s;
}

.history-item:hover {
  background: #f9fafb;
  transform: translateY(-1px);
}

/* Texte */
.history-item h3 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 5px;
  color: #111827;
}

.history-item .date {
  font-size: 0.85rem;
  color: #6b7280;
  margin-bottom: 10px;
}

.history-item .answer {
  font-size: 0.9rem;
  color: #374151;
}
</style>
