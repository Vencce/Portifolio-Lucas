<template>
  <section class="hero-section" aria-labelledby="hero-title">
    <!-- Curvas de nível: o elemento visual marcante da página -->
    <div class="hero-contours" aria-hidden="true">
      <ContourLines />
    </div>

    <div class="container hero-container">
      <div class="hero-content">
        <p class="hero-badge">
          <span class="badge-dot" aria-hidden="true"></span>
          Topografia e Engenharia
        </p>

        <h1 id="hero-title" class="hero-title">
          <span class="hero-greeting">Olá, sou</span>
          <span class="hero-name">[Seu Nome]</span>
          <span class="hero-role">Profissional de Topografia e Levantamentos Técnicos.</span>
        </h1>

        <p class="hero-subtitle">
          Precisão, tecnologia e confiança em cada levantamento. Especialista em coleta de dados espaciais para projetos de engenharia, arquitetura e georreferenciamento.
        </p>

        <div class="hero-actions">
          <a :href="hrefFor('projetos')" class="btn btn-primary" @click.prevent="goToSection('projetos')">
            Conhecer projetos
          </a>
          <a :href="mailHref" class="btn btn-outline btn-email">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            {{ site.email }}
          </a>
        </div>

        <dl class="hero-stats">
          <div class="stat-item">
            <dt class="stat-label">Anos de experiência</dt>
            <dd class="stat-number">+[X]</dd>
          </div>
          <div class="stat-item">
            <dt class="stat-label">Projetos entregues</dt>
            <dd class="stat-number">+[Y]</dd>
          </div>
          <div class="stat-item">
            <dt class="stat-label">Precisão técnica</dt>
            <dd class="stat-number">Alta</dd>
          </div>
        </dl>
      </div>

      <div class="hero-visual">
        <div class="image-wrapper">
          <img
            src="https://via.placeholder.com/600x700.png?text=Sua+Foto+Profissional+Aqui"
            alt="Profissional de topografia realizando levantamento em campo"
            class="hero-image"
            width="600"
            height="750"
            fetchpriority="high"
          />
        </div>
        <!-- Marcas de corte, como as de uma planta técnica -->
        <span class="tech-accent top-right" aria-hidden="true"></span>
        <span class="tech-accent bottom-left" aria-hidden="true"></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import ContourLines from './ContourLines.vue'
import { site, mailHref } from '../config/site'
import { useSectionNav } from '../composables/useSectionNav'

const { hrefFor, goToSection } = useSectionNav()
</script>

<style scoped>
.hero-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: min(100svh, 56rem);
  padding: calc(var(--header-h) + 3rem) 0 4.5rem;
  background-color: var(--bg-primary);
}

.hero-contours {
  position: absolute;
  inset: 0;
  z-index: -1;
  color: var(--brand-blue);
  opacity: 0.14;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
}

[data-theme="dark"] .hero-contours {
  opacity: 0.22;
}

.hero-container {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: center;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0 0 1.75rem;
  padding: 0.45rem 1rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 500;
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--brand-green);
  box-shadow: 0 0 0 4px var(--green-soft);
}

.hero-title {
  display: flex;
  flex-direction: column;
  margin: 0 0 1.5rem;
}

.hero-greeting {
  font-family: var(--font-body);
  font-size: var(--fs-lead);
  font-weight: 500;
  letter-spacing: 0;
  color: var(--text-secondary);
  margin-bottom: 0.35rem;
}

.hero-name {
  font-size: var(--fs-h1);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.035em;
  color: var(--text-primary);
  overflow-wrap: anywhere;
}

.hero-role {
  max-width: 28ch;
  margin-top: 1rem;
  font-size: clamp(1.2rem, 1.05rem + 0.8vw, 1.65rem);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--text-secondary);
}

.hero-subtitle {
  max-width: 34rem;
  margin: 0 0 2rem;
  font-size: var(--fs-lead);
  line-height: 1.65;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.btn-email {
  overflow-wrap: anywhere;
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem 0;
  width: 100%;
  margin-top: 2.75rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  flex-direction: column-reverse; /* dt (rótulo) vem antes no HTML, mas o número aparece em cima */
  padding-right: 2rem;
  margin-right: 2rem;
  border-right: 1px solid var(--border-color);
}

.stat-item:last-child {
  padding-right: 0;
  margin-right: 0;
  border-right: none;
}

.stat-number {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.hero-visual {
  position: relative;
  min-width: 0;
}

.image-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background-color: var(--bg-secondary);
  box-shadow: var(--shadow-lg);
}

.hero-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  aspect-ratio: 4 / 5;
}

.tech-accent {
  position: absolute;
  width: 44px;
  height: 44px;
  border: 2px solid var(--brand-accent);
}

.tech-accent.top-right {
  top: -14px;
  right: -14px;
  border-bottom: none;
  border-left: none;
}

.tech-accent.bottom-left {
  bottom: -14px;
  left: -14px;
  border-top: none;
  border-right: none;
}

@media (max-width: 900px) {
  .hero-section {
    min-height: auto;
    padding-top: calc(var(--header-h) + 2rem);
  }

  .hero-container {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
  }
}

@media (max-width: 576px) {
  .hero-actions {
    flex-direction: column;
    width: 100%;
  }

  .hero-actions .btn {
    width: 100%;
  }

  .stat-item {
    padding-right: 1.25rem;
    margin-right: 1.25rem;
  }

  .tech-accent.top-right {
    right: -6px;
  }

  .tech-accent.bottom-left {
    left: -6px;
  }
}
</style>
