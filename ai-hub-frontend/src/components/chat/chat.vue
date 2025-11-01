<template>
  <div class="layout">
    <Sidebar></Sidebar>
    <main class="content">
      <div class="chat-container">
        <h2>🤖 AI Hub Chat</h2>

        <div class="chat-box">
          <div
              v-for="(msg, index) in messages"
              :key="index"
              :class="['message', msg.role]"
          >
            <div class="bubble">
              <strong>{{ msg.role === 'user' ? 'Vous' : 'IA' }}:</strong>
              <span>{{ msg.content }}</span>
            </div>
          </div>
        </div>

        <div class="chat-input">
          <input
              type="text"
              v-model="userInput"
              placeholder="Tapez votre message..."
              @keyup.enter="sendMessage"
          />
          <button @click="sendMessage">Envoyer</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import Sidebar from "@/components/sidebar/sidebarbox.vue";

export default {
  name: 'ChatBox',
  components: {Sidebar},
  data() {
    return {
      userInput: "",
      messages: []
    };
  },
  methods: {
    async sendMessage() {
      if (!this.userInput) return;

      const userMessage = { role: "user", content: this.userInput };
      this.messages.push(userMessage);

      let aiReply = "❌ Erreur de connexion au serveur";

      try {
        const response = await fetch("http://127.0.0.1:5001/chat/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: this.userInput })
        });
        const data = await response.json();
        aiReply = data.reply;
        this.messages.push({ role: "ai", content: aiReply });

        // --- ENREGISTRER L'HISTORIQUE ---
        await fetch("http://127.0.0.1:5001/history/history", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: 1,                 // à remplacer par l'ID réel de l'utilisateur
            question: this.userInput,   // message utilisateur
            answer: aiReply             // réponse IA
          })
        });
      } catch (error) {
        this.messages.push({ role: "ai", content: aiReply });
        console.error("Erreur:", error);
      }

      this.userInput = "";
    }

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

.quick-access .cards {
  display: flex;
  gap: 15px;
  margin: 10px 0;
}

.recent-chats ul {
  list-style: none;
  padding: 0;
}

.recent-chats li {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  background: #f9fafb;
  margin-bottom: 8px;
  border-radius: 5px;
}

h2 {
  text-align: center;
  color: #333;
}

.chat-box {
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 10px;
  padding: 15px;
  height: 400px;
  overflow-y: auto;
  margin-bottom: 15px;
  background: white;
}

.message {
  margin: 10px 0;
  display: flex;
}

.message.user {
  justify-content: flex-end;
}

.message.ai {
  justify-content: flex-start;
}

.bubble {
  padding: 10px 15px;
  border-radius: 20px;
  max-width: 70%;
  line-height: 1.4;
}

.user .bubble {
  background: #007bff;
  color: white;
  border-bottom-right-radius: 5px;
}

.ai .bubble {
  background: #e5e5ea;
  color: black;
  border-bottom-left-radius: 5px;
}

.chat-input {
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 10px;
  border-radius: 20px;
  border: 1px solid #ccc;
}

button {
  padding: 10px 15px;
  border-radius: 20px;
  background: #007bff;
  color: white;
  border: none;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #0056b3;
}
</style>
