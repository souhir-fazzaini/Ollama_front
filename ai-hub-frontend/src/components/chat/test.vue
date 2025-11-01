<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">📜 Historique des conversations</h2>

    <ul class="space-y-4">
      <li v-for="item in history" :key="item.id"
          class="p-4 rounded-lg shadow hover:bg-gray-50 cursor-pointer flex justify-between">
        <div style="margin-top: 10px;">
          <h3 class="font-semibold text-lg">{{ item.question }}</h3>
          <p class="text-sm text-gray-600">{{ formatDate(item.created_at) }}</p>
          <p class="text-gray-500">{{ item.answer }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'ChatBox',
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
.chat-container {
  max-width: 100%;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  background: #f9f9f9;
  display: flex;
  flex-direction: column;
  margin-left: 40px;   /* espace à gauche */
  margin-right: 40px;  /* espace à droite */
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
