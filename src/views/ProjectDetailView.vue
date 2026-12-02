<template>
  <article v-if="project" class="project-detail">
    <div class="container">
      <header class="detail-header">
        <a :href="hrefFor('projetos')" class="back-link" @click.prevent="goToSection('projetos')">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
          Voltar aos projetos
        </a>

        <p class="detail-category">{{ project.category }}</p>
        <h1>{{ project.title }}</h1>

        <ul class="meta-tags">
          <li v-if="project.location" class="tag">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            {{ project.location }}
          </li>
          <li v-if="project.date" class="tag">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            {{ project.date }}
          </li>
        </ul>
      </header>

      <!-- A capa não aparecia nesta página antes -->
      <figure v-if="project.cover && !coverFailed" class="cover">
        <img :src="project.cover" :alt="project.title" width="800" height="600" @error="coverFailed = true" />
      </figure>

      <div class="content-grid">
        <!-- Ficha técnica -->
        <section class="technical-details" aria-labelledby="spec-title">
          <h2 id="spec-title">Ficha técnica</h2>

          <dl class="spec-list">
            <div class="spec-row">
              <dt>Objetivo</dt>
              <dd>{{ project.description }}</dd>
            </div>
            <div v-if="project.methods" class="spec-row">
              <dt>Métodos</dt>
              <dd>{{ project.methods }}</dd>
            </div>
            <div v-if="project.equipment" class="spec-row">
              <dt>Equipamentos</dt>
              <dd>{{ project.equipment }}</dd>
            </div>
          </dl>

          <div v-if="project.observations" class="observations">
            <h3>Observações técnicas</h3>
            <p>{{ project.observations }}</p>
          </div>
        </section>

        <!-- Galeria -->
        <section v-if="project.gallery?.length" class="gallery-section" aria-labelledby="gallery-title">
          <h2 id="gallery-title" class="sr-only">Galeria de fotos</h2>
          <ul class="gallery">
            <li v-for="(img, idx) in project.gallery" :key="idx">
              <button
                type="button"
                class="gallery-item"
                :aria-label="`Ampliar foto ${idx + 1} de ${project.gallery.length}`"
                @click="openLightbox(idx, $event)"
              >
                <img :src="img" alt="" class="gallery-img" loading="lazy" />
              </button>
            </li>
          </ul>
        </section>
      </div>

      <!-- Contato específico do projeto -->
      <section class="project-comments" aria-labelledby="doubts-title">
        <h2 id="doubts-title">Ficou com dúvidas sobre este levantamento?</h2>
        <p>
          Devido à privacidade técnica, discussões abertas estão desabilitadas. Envie uma mensagem direta referente a este projeto.
        </p>

        <form class="comment-form" @submit.prevent="requestQuote">
          <div class="form-group">
            <label for="detail-name">Seu nome</label>
            <input id="detail-name" v-model.trim="form.name" type="text" autocomplete="name" placeholder="Como devo te chamar?" required />
          </div>
          <div class="form-group">
            <label for="detail-message">Sua dúvida ou pedido de orçamento</label>
            <textarea id="detail-message" v-model.trim="form.message" rows="4" placeholder="Conte o que você precisa..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary">Solicitar orçamento para serviço semelhante</button>
          <p class="form-note">Ao enviar, abrimos o WhatsApp com a sua mensagem já preenchida.</p>
        </form>
      </section>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <transition name="fade">
        <div
          v-if="lightboxIndex !== null"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Galeria de fotos ampliada"
          @click.self="closeLightbox"
        >
          <button ref="closeBtn" type="button" class="lb-btn lb-close" aria-label="Fechar" @click="closeLightbox">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>

          <button v-if="project.gallery.length > 1" type="button" class="lb-btn lb-prev" aria-label="Foto anterior" @click="showPrev">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>

          <img :src="project.gallery[lightboxIndex]" :alt="`Foto ${lightboxIndex + 1} de ${project.gallery.length}: ${project.title}`" class="lb-image" />

          <button v-if="project.gallery.length > 1" type="button" class="lb-btn lb-next" aria-label="Próxima foto" @click="showNext">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>

          <p class="lb-counter" aria-live="polite">{{ lightboxIndex + 1 }} / {{ project.gallery.length }}</p>
        </div>
      </transition>
    </Teleport>
  </article>

  <div v-else class="not-found container">
    <h1>Projeto não encontrado</h1>
    <p>O endereço pode ter mudado ou o projeto ainda não foi publicado.</p>
    <a :href="hrefFor('projetos')" class="btn btn-primary" @click.prevent="goToSection('projetos')">Ver todos os projetos</a>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'
import { whatsappLink } from '../config/site'
import { useSectionNav } from '../composables/useSectionNav'

const route = useRoute()
const { hrefFor, goToSection } = useSectionNav()

const project = computed(() => projects.find((p) => p.slug === route.params.slug))
const coverFailed = ref(false)
const form = ref({ name: '', message: '' })

/* ---------- Título da aba e rolagem ao abrir a página ---------- */
const previousTitle = document.title

watch(
  project,
  (p) => {
    coverFailed.value = false
    document.title = p ? `${p.title} | Topografia.Pro` : `Projeto não encontrado | Topografia.Pro`
    window.scrollTo({ top: 0, behavior: 'auto' }) // sem isso a página abria na altura em que a home estava
  },
  { immediate: true }
)

onUnmounted(() => {
  document.title = previousTitle
  unlockScroll()
  window.removeEventListener('keydown', onKeydown)
})

/* ---------- WhatsApp ---------- */
const requestQuote = () => {
  const text = `Olá, meu nome é ${form.value.name}. Gostaria de falar sobre o projeto "${project.value.title}". ${form.value.message}`
  window.open(whatsappLink(text), '_blank', 'noopener')
}

/* ---------- Lightbox da galeria ---------- */
const lightboxIndex = ref(null)
const closeBtn = ref(null)
let triggerEl = null

const lockScroll = () => { document.body.style.overflow = 'hidden' }
const unlockScroll = () => { document.body.style.overflow = '' }

const openLightbox = async (index, event) => {
  triggerEl = event?.currentTarget ?? null
  lightboxIndex.value = index
  lockScroll()
  window.addEventListener('keydown', onKeydown)
  await nextTick()
  closeBtn.value?.focus()
}

const closeLightbox = () => {
  lightboxIndex.value = null
  unlockScroll()
  window.removeEventListener('keydown', onKeydown)
  triggerEl?.focus() // devolve o foco ao botão que abriu
}

const total = () => project.value?.gallery?.length ?? 0
const showNext = () => { lightboxIndex.value = (lightboxIndex.value + 1) % total() }
const showPrev = () => { lightboxIndex.value = (lightboxIndex.value - 1 + total()) % total() }

function onKeydown(event) {
  if (lightboxIndex.value === null) return

  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowRight' && total() > 1) showNext()
  else if (event.key === 'ArrowLeft' && total() > 1) showPrev()
  else if (event.key === 'Tab') {
    // Mantém o foco dentro do diálogo
    const focusables = [...document.querySelectorAll('.lightbox .lb-btn')]
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'auto' })
})
</script>

<style scoped>
.project-detail {
  padding: calc(var(--header-h) + 2rem) 0 var(--section-y);
}

.detail-header {
  max-width: 52rem;
  margin-bottom: 2.5rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.75rem;
  color: var(--accent-text);
  font-weight: 600;
  font-size: 0.95rem;
}

.back-link:hover {
  color: var(--brand-blue);
}

.detail-category {
  margin: 0 0 0.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--accent-text);
}

.detail-header h1 {
  font-size: var(--fs-h2);
  margin-bottom: 1.25rem;
}

.meta-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.9rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.cover {
  margin-bottom: 2.5rem;
  overflow: hidden;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  background: var(--bg-secondary);
}

.cover img {
  width: 100%;
  max-height: 460px;
  object-fit: cover;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: start;
}

@media (min-width: 900px) {
  .content-grid {
    grid-template-columns: 1fr 1fr;
  }

  .technical-details {
    position: sticky;
    top: calc(var(--header-h) + 1.5rem);
  }
}

/* ---------- Ficha técnica ---------- */
.technical-details {
  padding: clamp(1.5rem, 3vw, 2.25rem);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.technical-details h2 {
  font-size: 1.35rem;
  margin-bottom: 1.25rem;
}

.spec-row {
  padding: 1rem 0;
  border-top: 1px solid var(--border-color);
}

.spec-row dt {
  margin-bottom: 0.3rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
}

.spec-row dd {
  color: var(--text-secondary);
  line-height: 1.6;
}

.observations {
  margin-top: 0.5rem;
  padding: 1.1rem 1.25rem;
  background: var(--blue-soft);
  border-left: 3px solid var(--brand-blue);
  border-radius: var(--radius-md);
}

.observations h3 {
  margin-bottom: 0.4rem;
  font-size: 1rem;
}

.observations p {
  margin: 0;
  font-size: 0.95rem;
}

/* ---------- Galeria ---------- */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr));
  gap: 1rem;
}

.gallery-item {
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  cursor: zoom-in;
}

.gallery-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.gallery-item:hover .gallery-img {
  transform: scale(1.04);
}

/* ---------- Contato do projeto ---------- */
.project-comments {
  max-width: 44rem;
  margin: clamp(3rem, 6vw, 5rem) auto 0;
  padding: clamp(1.5rem, 4vw, 3rem);
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.project-comments h2 {
  font-size: var(--fs-h3);
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: 1.75rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
}

.comment-form input,
.comment-form textarea {
  width: 100%;
  padding: 0.8rem 1rem;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 1rem;
  transition: var(--transition);
}

.comment-form textarea {
  resize: vertical;
}

.comment-form input:focus,
.comment-form textarea:focus {
  outline: none;
  border-color: var(--brand-blue);
  box-shadow: 0 0 0 3px var(--blue-soft);
}

.form-note {
  margin: 0;
  font-size: 0.9rem;
  text-align: center;
}

/* ---------- Não encontrado ---------- */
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

/* ---------- Lightbox ---------- */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  background: rgba(10, 14, 22, 0.92);
}

.lb-image {
  max-width: min(100%, 1100px);
  max-height: 100%;
  object-fit: contain;
  border-radius: var(--radius-md);
}

.lb-btn {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  color: #ffffff;
  cursor: pointer;
  transition: var(--transition);
}

.lb-btn:hover {
  background: rgba(255, 255, 255, 0.24);
}

.lb-btn:focus-visible {
  outline-color: #ffffff;
}

.lb-close { top: 1rem; right: 1rem; }
.lb-prev { left: 1rem; top: 50%; transform: translateY(-50%); }
.lb-next { right: 1rem; top: 50%; transform: translateY(-50%); }

.lb-counter {
  position: absolute;
  bottom: 1.25rem;
  left: 0;
  right: 0;
  margin: 0;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
  text-align: center;
}

@media (max-width: 576px) {
  .lb-prev { left: 0.5rem; }
  .lb-next { right: 0.5rem; }
}
</style>
