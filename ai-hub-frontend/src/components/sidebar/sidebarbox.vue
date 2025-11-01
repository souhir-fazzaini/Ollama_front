<script>
export default {
  name: "SidebarBox",
};
</script>

<template>
  <!-- Sidebar -->
  <aside class="sidebar">
    <div class="logo">IAConnect</div>
    <nav class="menu">
      <a href="/dashboard">🏠 Dashboard</a>
      <a href="/chat">💬 Chat</a>
      <a href="/history">📜 Historique</a>

      <a href="/profile">👤 Profil</a>
    </nav>
    <div class="logout">
      <button>🚪 Déconnexion</button>
    </div>
  </aside>
</template>

<style>
.sidebar {
  width: 250px;
  background-color: #1f2937; /* gris foncé */
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Logo */
.sidebar .logo {
  padding: 20px;
  font-size: 22px;
  font-weight: bold;
  border-bottom: 1px solid #374151;
  text-align: center;
}

/* Menu */
.sidebar .menu {
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.sidebar .menu a {
  text-decoration: none;
  color: white;
  padding: 10px;
  border-radius: 5px;
  margin-bottom: 10px;
  transition: background 0.3s;
}

.sidebar .menu a:hover {
  background: #374151; /* gris clair */
}

/* Logout */
.sidebar .logout {
  padding: 20px;
  border-top: 1px solid #374151;
}

.sidebar .logout button {
  width: 100%;
  padding: 10px;
  background: #ef4444; /* rouge */
  border: none;
  border-radius: 5px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.sidebar .logout button:hover {
  background: #dc2626; /* rouge foncé */
}

</style>
