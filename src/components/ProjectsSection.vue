<template>
  <section id="projetos" class="section projects-section" aria-labelledby="projects-title">
    <div class="container">
      <div class="section-header">
        <h2 id="projects-title" class="section-title">Portfólio de projetos</h2>
        <p class="section-subtitle">Conheça alguns dos levantamentos e serviços executados recentemente.</p>
      </div>

      <!-- Só aparece quando há mais de uma categoria com projetos (antes havia filtros que levavam a telas vazias) -->
      <div v-if="showFilters" class="filters-container" role="group" aria-label="Filtrar projetos por categoria">
        <button
          v-for="category in categories"
          :key="category.name"
          type="button"
          class="filter-btn"
          :class="{ active: activeFilter === category.name }"
          :aria-pressed="activeFilter === category.name"
          @click="activeFilter = category.name"
        >
          {{ category.name }}
          <span class="filter-count">{{ category.count }}</span>
        </button>
      </div>

      <transition-group name="list" tag="ul" class="projects-grid">
        <li v-for="project in filteredProjects" :key="project.id">
          <ProjectCard :project="project" />
        </li>
      </transition-group>

      <div v-if="filteredProjects.length === 0" class="empty-state">
        <p>Novos projetos serão publicados em breve.</p>
        <a :href="hrefFor('contato')" class="btn btn-outline" @click.prevent="goToSection('contato')">
          Fale comigo sobre o seu projeto
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard.vue'
import { useSectionNav } from '../composables/useSectionNav'

const { hrefFor, goToSection } = useSectionNav()

const ALL = 'Todos'
const activeFilter = ref(ALL)

// Ordem em que as categorias aparecem nos filtros
const categoryOrder = [
  'Levantamentos Topográficos',
  'Georreferenciamento',
  'Obras e Locações',
  'Mapeamentos',
  'Outros'
]

const categories = computed(() => {
  const names = [...new Set(projects.map((p) => p.category))]
  const ordered = [
    ...categoryOrder.filter((c) => names.includes(c)),
    ...names.filter((c) => !categoryOrder.includes(c)) // categorias novas que você criar
  ]
  return [
    { name: ALL, count: projects.length },
    ...ordered.map((name) => ({
      name,
      count: projects.filter((p) => p.category === name).length
    }))
  ]
})

// "Todos" + 1 categoria seria um filtro redundante
const showFilters = computed(() => categories.value.length > 2)

const filteredProjects = computed(() =>
  activeFilter.value === ALL
    ? projects
    : projects.filter((project) => project.category === activeFilter.value)
)
</script>

<style scoped>
.projects-section {
  background-color: var(--bg-primary);
}

.filters-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: -1rem 0 2.5rem;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 1.1rem;
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.filter-btn:hover {
  border-color: var(--brand-accent);
  color: var(--accent-text);
}

.filter-btn.active {
  background: var(--brand-accent);
  border-color: var(--brand-accent);
  color: #ffffff;
}

.filter-count {
  min-width: 1.4rem;
  padding: 0 0.4rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-pill);
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.4rem;
  text-align: center;
}

.filter-btn.active .filter-count {
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 2rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding: 3rem 0;
}

.empty-state p {
  margin: 0;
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
