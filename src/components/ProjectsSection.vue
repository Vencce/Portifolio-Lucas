<template>
  <section id="projetos" class="projects-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Portfólio de Projetos</h2>
        <p class="section-subtitle">Conheça alguns dos levantamentos e serviços executados recentemente.</p>
      </div>

      <div class="filters-container">
        <button
          v-for="category in categories"
          :key="category"
          @click="activeFilter = category"
          class="filter-btn"
          :class="{ active: activeFilter === category }"
        >
          {{ category }}
        </button>
      </div>

      <transition-group name="list" tag="div" class="projects-grid">
        <div v-for="project in filteredProjects" :key="project.id" class="project-card">
          <div class="card-image-wrapper">
            <img :src="project.cover" :alt="project.title" class="project-cover" />
          </div>
          <div class="card-content">
            <span class="project-category">{{ project.category }}</span>
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-location" v-if="project.location">
              📍 {{ project.location }}
            </p>
            <p class="project-summary">{{ project.summary }}</p>
            <router-link :to="'/projetos/' + project.slug" class="btn-link">
              Ver detalhes do projeto
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </router-link>
          </div>
        </div>
      </transition-group>

      <div v-if="filteredProjects.length === 0" class="empty-state">
        <p>Nenhum projeto encontrado para esta categoria no momento.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { projects } from '../data/projects'

const activeFilter = ref('Todos')

const categories = [
  'Todos',
  'Levantamentos Topográficos',
  'Georreferenciamento',
  'Obras e Locações',
  'Mapeamentos',
  'Outros'
]

const filteredProjects = computed(() => {
  if (activeFilter.value === 'Todos') {
    return projects
  }
  return projects.filter(project => project.category === activeFilter.value)
})
</script>

<style scoped>
.projects-section {
  padding: 6rem 0;
  background-color: var(--bg-primary);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-title {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.1rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
}

.filters-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 4rem;
}

.filter-btn {
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  transition: var(--transition);
}

.filter-btn:hover {
  border-color: var(--brand-accent);
  color: var(--brand-accent);
}

.filter-btn.active {
  background: var(--brand-accent);
  border-color: var(--brand-accent);
  color: #ffffff;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2.5rem;
}

.project-card {
  background-color: var(--bg-secondary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--card-shadow);
  border: 1px solid var(--border-color);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  border-color: var(--brand-accent);
}

.card-image-wrapper {
  width: 100%;
  height: 220px;
  overflow: hidden;
}

.project-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover .project-cover {
  transform: scale(1.05);
}

.card-content {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.project-category {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--brand-accent);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
}

.project-title {
  font-size: 1.25rem;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.project-location {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.project-summary {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  flex-grow: 1;
}

.btn-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--brand-accent);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  transition: var(--transition);
  margin-top: auto;
}

.btn-link:hover {
  color: var(--brand-blue);
  gap: 0.8rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 0;
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>