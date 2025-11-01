<template>
  <div class="layout">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Contenu -->
    <main class="content">
      <h1>👤 Mon Profil</h1>
      <form @submit.prevent="updateProfile" class="profile-form">
        <label for="name">Nom :</label>
        <input id="name" v-model="name" type="text" />

        <label for="email">Email :</label>
        <input id="email" v-model="email" type="email" />

        <label for="password">Mot de passe :</label>
        <input id="password" v-model="password" type="password" />

        <button type="submit">💾 Mettre à jour</button>
      </form>
    </main>
  </div>
</template>

<script>
import Sidebar from "@/components/sidebar/sidebarbox.vue";

export default {
  name: "UserProfile",
  components: { Sidebar },
  data() {
    return {
      name: "Souhir Fazzaini",
      email: "souhir@example.com",
      password: "",
      userId: 1, // id de l'utilisateur connecté (à adapter selon ton auth)
    };
  },
  methods: {
    async updateProfile() {
      try {
        const res = await fetch(`http://localhost:5001/users/user/${this.userId}`, {
          method: "PUT", // ou POST selon ton API
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: this.name,
            email: this.email,
            password: this.password,
          }),
        });

        if (!res.ok) throw new Error("Erreur lors de la mise à jour");

        const data = await res.json();
        alert(`Profil mis à jour avec succès ✅ : ${data.message}`);
      } catch (err) {
        console.error(err);
        alert("Erreur lors de la mise à jour du profil ❌");
      }
    },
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

/* Contenu principal */
.content {
  flex: 1;
  background: #f9fafb;
  padding: 150px;
  padding-left: 300px;
}

.content h1 {
  font-size: 24px;
  margin-bottom: 20px;
  color: #1f2937;
}

/* Formulaire */
.profile-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 400px;
  background: #ffffff;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.profile-form label {
  font-weight: bold;
  color: #374151;
}

.profile-form input {
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.profile-form input:focus {
  border-color: #2563eb;
}

.profile-form button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 15px;
  font-weight: bold;
  transition: background 0.3s;
}

.profile-form button:hover {
  background: #1d4ed8;
}
</style>
