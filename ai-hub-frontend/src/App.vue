<template>
  <router-view></router-view>

</template>

<script>

export default {
  name: "App",
};
</script>
<style>
/* Faire en sorte que le composant remplisse tout l'écran */
html, body, #app {
  height: 100%;
  margin: 0;
}

#app {
  display: flex;
  flex-direction: column;
}
</style>
