<template>
  <nav class="nav-bar">
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/breathing">Breathing</RouterLink>
    <RouterLink to="/wellness">Wellness</RouterLink>
    <RouterLink to="/ai-support">AI Support</RouterLink>
  </nav>
</template>

<style scoped>
.nav-bar {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: #e8f5e9;
}
a { text-decoration: none; color: #2e7d32; }
.router-link-active { font-weight: bold; text-decoration: underline; }
</style>