<template>
  <button @click="themeStore.toggleTheme" class="theme-toggle" aria-label="Alternar Tema">
    <span v-if="themeStore.isDark">☀️</span>
    <span v-else>🌙</span>
  </button>
</template>

<script setup>
import { useThemeStore } from '../stores/theme'
const themeStore = useThemeStore()
</script>

<style scoped>
.theme-toggle {
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}
.theme-toggle:hover {
  background: var(--bg-secondary);
}
</style>