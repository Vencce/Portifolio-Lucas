<template>
  <article v-if="project" class="project-detail">
    <!-- Cabeçalho da página -->
    <header class="detail-hero">
      <div class="detail-contours" aria-hidden="true">
        <ContourLines />
      </div>

      <div class="container">
        <a :href="hrefFor('projetos')" class="back-link" @click.prevent="goToSection('projetos')">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Voltar aos projetos
        </a>

        <p class="detail-category">
          <span class="category-dot" aria-hidden="true"></span>
          {{ project.category }}
        </p>

        <h1 class="detail-title">{{ project.title }}</h1>

        <ul v-if="project.location || project.date" class="meta-tags">
          <li v-if="project.location" class="meta-chip">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            {{ project.location }}
          </li>
          <li v-if="project.date" class="meta-chip">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            {{ project.date }}
          </li>
        </ul>
      </div>
    </header>

    <div class="container detail-body">
      <!-- Imagem do projeto, com zoom -->
      <section v-if="mainImage && !imageFailed" class="plan-section" aria-labelledby="plan-title">
        <h2 id="plan-title" class="sr-only">Imagem do projeto</h2>

        <figure class="plan">
          <div class="plan-wrap">
            <button
              type="button"
              class="plan-frame"
              aria-haspopup="dialog"
              :aria-label="`Ampliar imagem do projeto: ${imageAlt}`"
              @click="viewerOpen = true"
            >
              <img :src="mainImage" :alt="imageAlt" class="plan-img" decoding="async" @error="imageFailed = true" />

              <span class="plan-cta" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>
                Ampliar e dar zoom
              </span>
            </button>

            <!-- Marcas de corte, como as da planta técnica -->
            <span class="tech-accent top-right" aria-hidden="true"></span>
            <span class="tech-accent bottom-left" aria-hidden="true"></span>
          </div>

          <figcaption class="plan-caption">
            <span class="caption-title">Planta do levantamento</span>
            <span class="caption-hint">Clique na imagem para ampliar e ver os detalhes</span>
          </figcaption>
        </figure>
      </section>

      <!-- Ficha técnica -->
      <section class="spec-card" aria-labelledby="spec-title">
        <header class="spec-head">
          <div class="spec-icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>
          </div>
          <div>
            <h2 id="spec-title">Ficha técnica</h2>
            <p>Principais dados do levantamento</p>
          </div>
        </header>

        <!-- Números de destaque -->
        <ul v-if="highlights.length" class="highlights">
          <li v-for="(item, i) in highlights" :key="item.label" class="tile" :class="{ 'is-primary': i === 0 }">
            <span class="tile-label">{{ item.label }}</span>
            <span class="tile-value">
              {{ item.value }}<small v-if="item.unit" class="tile-unit">{{ item.unit }}</small>
            </span>
          </li>
        </ul>

        <!-- Detalhes -->
        <dl class="spec-grid">
          <div v-for="row in specs" :key="row.label" class="spec-row" :class="{ 'is-wide': row.wide }">
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>

        <aside v-if="project.observations" class="observations">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          <div>
            <h3>Observações</h3>
            <p>{{ project.observations }}</p>
          </div>
        </aside>
      </section>

      <div class="detail-footer">
        <a :href="hrefFor('projetos')" class="btn btn-outline" @click.prevent="goToSection('projetos')">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Voltar aos projetos
        </a>
      </div>
    </div>

    <ImageZoomViewer v-if="mainImage" v-model="viewerOpen" :src="mainImage" :alt="imageAlt" :title="project.title" />
  </article>

  <div v-else class="not-found container">
    <h1>Projeto não encontrado</h1>
    <p>O endereço pode ter mudado ou o projeto ainda não foi publicado.</p>
    <a :href="hrefFor('projetos')" class="btn btn-primary" @click.prevent="goToSection('projetos')">Ver todos os projetos</a>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'
import ContourLines from '../components/ContourLines.vue'
import ImageZoomViewer from '../components/ImageZoomViewer.vue'
import { useSectionNav } from '../composables/useSectionNav'

const route = useRoute()
const { hrefFor, goToSection } = useSectionNav()

const project = computed(() => projects.find((p) => p.slug === route.params.slug))

const viewerOpen = ref(false)
const imageFailed = ref(false)

// Imagem grande do projeto (a planta). Se o projeto não tiver "image", usa a capa.
const mainImage = computed(() => project.value?.image || project.value?.cover || '')
const imageAlt = computed(
  () => project.value?.imageAlt || `Imagem do projeto ${project.value?.title ?? ''}`.trim()
)

// Números de destaque no topo da ficha técnica
const highlights = computed(() => project.value?.highlights ?? [])

// Linhas de detalhe da ficha técnica
const specs = computed(() => {
  const p = project.value
  if (!p) return []
  const rows = []
  if (p.description) rows.push({ label: 'Objetivo', value: p.description, wide: true })
  if (p.methods) rows.push({ label: 'Métodos', value: p.methods })
  if (p.equipment) rows.push({ label: 'Equipamentos', value: p.equipment })
  ;(p.specs ?? []).forEach((row) => rows.push(row))
  return rows
})

/* ---------- Título da aba e rolagem ao abrir a página ---------- */
const previousTitle = document.title

watch(
  project,
  (p) => {
    imageFailed.value = false
    viewerOpen.value = false
    document.title = p ? `${p.title} | Topografia.Pro` : 'Projeto não encontrado | Topografia.Pro'
    window.scrollTo({ top: 0, behavior: 'auto' })
  },
  { immediate: true }
)

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'auto' })
})

onUnmounted(() => {
  document.title = previousTitle
})
</script>

<style scoped>
.project-detail {
  padding-bottom: var(--section-y);
}

/* ---------------------------------------------------------------
   Cabeçalho
   --------------------------------------------------------------- */
.detail-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: calc(var(--header-h) + 2rem) 0 clamp(2rem, 5vw, 3.5rem);
}

.detail-contours {
  position: absolute;
  inset: 0;
  z-index: -1;
  color: var(--brand-blue);
  opacity: 0.13;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, #000 30%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 30%, transparent 100%);
}

[data-theme="dark"] .detail-contours {
  opacity: 0.2;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-left: -0.6rem;
  padding: 0.45rem 0.9rem 0.45rem 0.7rem;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  color: var(--text-secondary);
  font-size: 0.95rem;
  font-weight: 500;
  transition: var(--transition);
}

.back-link svg {
  color: var(--brand-accent);
  transition: transform 0.25s ease;
}

.back-link:hover {
  background: var(--bg-secondary);
  border-color: var(--border-color);
  color: var(--text-primary);
}

.back-link:hover svg {
  transform: translateX(-3px);
}

.detail-category {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin: 1.5rem 0 1rem;
  padding: 0.4rem 1rem;
  background: var(--accent-soft);
  border: 1px solid rgba(var(--accent-rgb), 0.28);
  border-radius: var(--radius-pill);
  color: var(--text-primary);
  font-size: 0.875rem;
  font-weight: 600;
}

.category-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-accent);
}

.detail-title {
  max-width: 20em;
  margin-bottom: 1.5rem;
  font-size: clamp(2rem, 1.3rem + 3vw, 3.4rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
}

.meta-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 1.05rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--text-primary);
  font-size: 0.925rem;
  font-weight: 500;
}

.meta-chip svg {
  flex-shrink: 0;
  color: var(--brand-accent);
}

/* ---------------------------------------------------------------
   Imagem do projeto
   --------------------------------------------------------------- */
.detail-body {
  display: flex;
  flex-direction: column;
  gap: clamp(2.5rem, 6vw, 4rem);
}

.plan {
  margin: 0;
}

.plan-wrap {
  position: relative;
}

.plan-frame {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  background: #ffffff; /* a planta é desenhada sobre fundo branco, nos dois temas */
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  cursor: zoom-in;
  transition: var(--transition);
}

.plan-frame:hover {
  border-color: var(--brand-accent);
  transform: translateY(-2px);
}

.plan-frame:focus-visible {
  outline-offset: 4px;
}

.plan-img {
  width: 100%;
  height: auto;
}

.plan-cta {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.7rem 1.15rem;
  background: var(--brand-accent);
  border-radius: var(--radius-pill);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  color: #ffffff;
  font-size: 0.925rem;
  font-weight: 600;
  transition: var(--transition);
}

.plan-frame:hover .plan-cta {
  background: var(--brand-blue);
}

.tech-accent {
  position: absolute;
  width: 44px;
  height: 44px;
  border: 2px solid var(--brand-accent);
  pointer-events: none;
}

.tech-accent.top-right {
  top: -12px;
  right: -12px;
  border-bottom: none;
  border-left: none;
  border-top-right-radius: 6px;
}

.tech-accent.bottom-left {
  bottom: -12px;
  left: -12px;
  border-top: none;
  border-right: none;
  border-bottom-left-radius: 6px;
}

.plan-caption {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.35rem 1.5rem;
  margin-top: 1.25rem;
  font-size: 0.925rem;
}

.caption-title {
  color: var(--text-primary);
  font-weight: 600;
}

.caption-hint {
  color: var(--text-secondary);
}

/* ---------------------------------------------------------------
   Ficha técnica
   --------------------------------------------------------------- */
.spec-card {
  padding: clamp(1.5rem, 4vw, 3rem);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--card-shadow);
}

.spec-head {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: clamp(1.5rem, 3vw, 2.25rem);
}

.spec-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  background: var(--accent-soft);
  border-radius: var(--radius-md);
  color: var(--brand-accent);
}

.spec-head h2 {
  margin: 0 0 0.15rem;
  font-size: clamp(1.4rem, 1.2rem + 0.8vw, 1.85rem);
}

.spec-head p {
  margin: 0;
  font-size: 0.95rem;
}

/* Números de destaque */
.highlights {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.tile {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
  padding: 1.25rem 1.4rem;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.tile.is-primary {
  grid-column: span 2;
  background: var(--blue-soft);
  border-color: rgba(var(--blue-rgb), 0.35);
}

.tile-label {
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
}

.tile-value {
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 1.2rem + 1.6vw, 2.2rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.tile.is-primary .tile-value {
  font-size: clamp(2.2rem, 1.4rem + 3vw, 3.4rem);
}

.tile-unit {
  margin-left: 0.3rem;
  color: var(--text-secondary);
  font-size: 0.45em;
  font-weight: 600;
  letter-spacing: 0;
}

/* Detalhes */
.spec-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(2rem, 5vw, 4rem);
  margin-top: clamp(1.5rem, 3vw, 2.25rem);
}

.spec-row {
  padding: 1.15rem 0;
  border-top: 1px solid var(--border-color);
}

.spec-row.is-wide {
  grid-column: 1 / -1;
}

.spec-row dt {
  margin-bottom: 0.35rem;
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 600;
}

.spec-row dd {
  color: var(--text-primary);
  font-size: 1.025rem;
  line-height: 1.65;
}

.spec-row.is-wide dd {
  max-width: 70ch;
}

.observations {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  margin-top: 1rem;
  padding: 1.15rem 1.35rem;
  background: var(--blue-soft);
  border-left: 3px solid var(--brand-blue);
  border-radius: var(--radius-md);
}

.observations svg {
  flex-shrink: 0;
  margin-top: 0.15rem;
  color: var(--brand-blue);
}

.observations h3 {
  margin-bottom: 0.3rem;
  font-size: 1rem;
}

.observations p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
}

.detail-footer {
  display: flex;
}

/* ---------------------------------------------------------------
   Não encontrado
   --------------------------------------------------------------- */
.not-found {
  padding-top: calc(var(--header-h) + 4rem);
  padding-bottom: 6rem;
}

.not-found h1 {
  font-size: var(--fs-h2);
}

.not-found .btn {
  margin-top: 0.5rem;
}

/* ---------------------------------------------------------------
   Responsivo
   --------------------------------------------------------------- */
@media (max-width: 900px) {
  .highlights {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .tile.is-primary {
    grid-column: 1 / -1;
  }
}

@media (max-width: 700px) {
  .spec-grid {
    grid-template-columns: 1fr;
  }

  .caption-hint {
    display: none;
  }

  .plan-cta {
    right: 0.6rem;
    bottom: 0.6rem;
    padding: 0.55rem 0.9rem;
    font-size: 0.85rem;
  }

  .tech-accent.top-right {
    right: -6px;
  }

  .tech-accent.bottom-left {
    left: -6px;
  }
}
</style>