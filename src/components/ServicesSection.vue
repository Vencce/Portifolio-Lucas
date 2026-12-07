<template>
  <section id="servicos" class="section services-section" aria-labelledby="services-title">
    <div class="container">
      <div class="section-header">
        <h2 id="services-title" class="section-title">Serviços especializados</h2>
        <p class="section-subtitle">Soluções precisas e tecnológicas para a sua necessidade em campo.</p>
      </div>

      <ul class="services-grid">
        <li v-for="service in services" :key="service.id" class="service-card">
          <div class="service-icon" v-html="service.icon"></div>
          <h3 class="service-title">{{ service.title }}</h3>
          <p class="service-desc">{{ service.description }}</p>

        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { services } from '../data/services'
</script>

<style scoped>
.services-section {
  background-color: var(--bg-secondary);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.5rem;
}

.service-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 2rem;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  transition: var(--transition);
}

.service-card:hover {
  border-color: var(--brand-accent);
}

.service-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  padding: 0.9rem;
  background-color: var(--accent-soft);
  color: var(--brand-accent);
  border-radius: var(--radius-md);
}

.service-title {
  margin-bottom: 0.75rem;
  font-size: var(--fs-h3);
}

.service-desc {
  flex-grow: 1;
  margin-bottom: 0;
  font-size: 0.975rem;
  line-height: 1.6;
}

</style>
