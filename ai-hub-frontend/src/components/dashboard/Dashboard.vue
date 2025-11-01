<template>
  <div class="layout">
    <Sidebar></Sidebar>
    <main class="content">
      <div class="dashboard">
        <!-- Header -->
        <header class="dashboard-header">
          <h1>Bienvenue, Souhir 👋</h1>
        </header>

        <!-- Statistiques -->
        <section class="stats">
          <div class="card">💬 Conversations : {{ totalConversations }}</div>
          <div class="card">✉️ Messages : {{ messages }}</div>
          <div class="card">⏰ Dernière activité : {{ lastActivity }}</div>
        </section>

        <!-- Accès rapide -->
        <section class="quick-access">
          <h2>Accès rapide</h2>
          <div class="cards">
            <div class="card">
              <router-link to="/history" class="card">📜 Historique</router-link>
            </div>
            <div class="card">
              <router-link to="/profile" class="card">👤 Profil</router-link>
            </div>
          </div>
        </section>
        <section class="recent-chats">
          <h2>Dernières conversations</h2>
          <ul>
            <li v-for="item in history" :key="item.id">
              {{ item.answer }} – {{ item.created_at }}
            </li>
          </ul>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import Sidebar from "@/components/sidebar/sidebarbox.vue";

export default {
  name: "HelloWorld",
  components: { Sidebar },
  data() {
    return {
      totalConversations: 0,
      messages: 0,
      lastActivity: "—",
      history: [] // 👉 liste des conversations
    };
  },
  methods: {
    async fetchStats() {
      try {
        const response = await fetch("http://127.0.0.1:5001/history/stats");
        const data = await response.json();

        this.totalConversations = data.total_conversations;
        this.messages = data.total_messages;
        this.lastActivity = data.last_activity
            ? new Date(data.last_activity).toLocaleString()
            : "Aucune activité";
      } catch (error) {
        console.error("❌ Erreur lors de la récupération des stats :", error);
      }
    },
    async fetchHistory() {
      try {
        const res = await fetch("http://localhost:5001/history/history");
        this.history = await res.json();
        console.log("history",this.history.value)
      } catch (err) {
        console.error("Erreur lors du chargement :", err);
      }
    }
  },
  mounted() {
    this.fetchStats();
    this.fetchHistory();
  }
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

/*
/* Contenu principal */
.content {
  flex: 1;
  background: #f3f4f6;
  padding: 30px;
}

.content h1 {
  font-size: 26px;
  margin-bottom: 15px;
}
.dashboard {
  padding: 20px;
  font-family: Arial, sans-serif;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-primary {
  background: #2563eb;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  cursor: pointer;
}

.stats {
  display: flex;
  gap: 15px;
  margin: 20px 0;
}

.card {
  flex: 1;
  background: #f3f4f6;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
  text-decoration: none;  /* enlève le soulignement */
  color: inherit;         /* garde la couleur du parent */
  display: block;
}

.quick-access .cards {
  display: flex;
  gap: 15px;
  margin: 10px 0;
}
/* Liste scrollable */
.recent-chats ul {
  list-style: none;
  padding: 0;
}

.recent-chats li {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  background: #ffffff;
  margin-bottom: 8px;
  border-radius: 5px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}
</style>
