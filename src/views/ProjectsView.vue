<template>
  <div class="projects-view">
    <ProjectsSection />
  </div>
</template>

<script setup>
import ProjectsSection from '../components/ProjectsSection.vue'
</script>

<style scoped>
/* O cabeçalho é fixo: reserva o espaço dele no topo da página */
.projects-view {
  padding-top: var(--header-h);
}
</style>
