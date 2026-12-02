<template>
  <article class="project-card">
    <div class="card-image-wrapper">
      <img
        v-if="!imageFailed"
        :src="project.cover"
        alt=""
        class="project-cover"
        width="800"
        height="600"
        loading="lazy"
        @error="imageFailed = true"
      />
      <!-- Se a imagem não carregar, o card continua com boa aparência -->
      <div v-else class="cover-fallback" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
      </div>
    </div>

    <div class="card-content">
      <p class="project-category">{{ project.category }}</p>

      <h3 class="project-title">
        <!-- O link se estende por todo o card (::after), então o card inteiro é clicável -->
        <router-link :to="'/projetos/' + project.slug" class="card-link">
          {{ project.title }}
        </router-link>
      </h3>

      <ul v-if="project.location || project.date" class="project-meta">
        <li v-if="project.location">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          {{ project.location }}
        </li>
        <li v-if="project.date">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          {{ project.date }}
        </li>
      </ul>

      <p class="project-summary">{{ project.summary }}</p>

      <span class="card-cta" aria-hidden="true">
        Ver detalhes do projeto
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </span>
    </div>
  </article>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  project: {
    type: Object,
    required: true
  }
})

const imageFailed = ref(false)
</script>

<style scoped>
.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--card-shadow);
  transition: var(--transition);
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: var(--brand-accent);
}

.card-image-wrapper {
  height: 220px;
  overflow: hidden;
  background-color: var(--bg-primary);
}

.project-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover .project-cover {
  transform: scale(1.04);
}

.cover-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: var(--blue-soft);
  color: var(--brand-blue);
}

.card-content {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  padding: 1.75rem;
}

.project-category {
  margin: 0 0 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--accent-text);
}

.project-title {
  margin-bottom: 0.75rem;
  font-size: var(--fs-h3);
  line-height: 1.3;
}

.card-link {
  color: var(--text-primary);
}

.card-link:hover {
  color: var(--text-primary);
}

/* Área de clique do card inteiro */
.card-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-lg);
}

.card-link:focus-visible {
  outline: none;
}

.card-link:focus-visible::after {
  outline: 2px solid var(--brand-blue);
  outline-offset: 3px;
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1.25rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.project-meta li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.project-meta svg {
  flex-shrink: 0;
  color: var(--text-secondary);
}

.project-summary {
  flex-grow: 1;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
  line-height: 1.6;
}

.card-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: auto;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent-text);
  transition: var(--transition);
}

.project-card:hover .card-cta {
  color: var(--brand-blue);
  gap: 0.8rem;
}
</style>
