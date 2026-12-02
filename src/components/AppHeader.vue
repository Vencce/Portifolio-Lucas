<template>
  <header class="app-header" :class="{ 'is-scrolled': isScrolled || isMobileMenuOpen }">
    <div class="container header-container">
      <!-- Logo / Nome Profissional -->
      <div class="logo">
        <router-link to="/" aria-label="Topografia.Pro, ir para o início" @click="onHome">
          <!-- Substitua por uma tag <img> quando tiver sua logo -->
          <span class="logo-text">Topografia<span class="logo-dot">.</span>Pro</span>
        </router-link>
      </div>

      <!-- Navegação Desktop -->
      <nav class="desktop-nav" aria-label="Principal">
        <ul>
          <li>
            <router-link
              to="/"
              active-class=""
              exact-active-class=""
              :class="{ active: isHomeTop }"
              :aria-current="isHomeTop ? 'page' : undefined"
              @click="onHome"
            >
              Início
            </router-link>
          </li>
          <li v-for="link in links" :key="link.id">
            <a
              :href="hrefFor(link.id)"
              :class="{ active: activeSection === link.id }"
              :aria-current="activeSection === link.id ? 'location' : undefined"
              @click.prevent="navigate(link.id)"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>

      <!-- Ações (Orçamento, Tema e Menu Mobile) -->
      <div class="header-actions">
        <a
          :href="hrefFor('contato')"
          class="btn btn-primary btn-sm header-cta"
          @click.prevent="navigate('contato')"
        >
          Solicitar orçamento
        </a>

        <ThemeToggle />

        <button
          type="button"
          class="mobile-menu-btn"
          :aria-label="isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-nav"
          @click="toggleMobileMenu"
        >
          <span class="hamburger" :class="{ 'is-active': isMobileMenuOpen }"></span>
        </button>
      </div>
    </div>

    <!-- Navegação Mobile -->
    <transition name="slide-down">
      <nav v-if="isMobileMenuOpen" id="mobile-nav" class="mobile-nav" aria-label="Principal (mobile)">
        <ul>
          <li><router-link to="/" @click="onHome">Início</router-link></li>
          <li v-for="link in links" :key="link.id">
            <a :href="hrefFor(link.id)" @click.prevent="navigate(link.id)">{{ link.label }}</a>
          </li>
          <li class="mobile-cta">
            <a
              :href="hrefFor('contato')"
              class="btn btn-primary"
              @click.prevent="navigate('contato')"
            >
              Solicitar orçamento
            </a>
          </li>
        </ul>
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
import { useSectionNav } from '../composables/useSectionNav'

const route = useRoute()
const { hrefFor, goToSection, goTop } = useSectionNav()

const links = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' }
]

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeSection = ref('')

// "Início" fica ativo na home enquanto nenhuma seção chegou à linha de leitura
const isHomeTop = computed(() => route.path === '/' && !activeSection.value)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const navigate = (id) => {
  closeMobileMenu()
  goToSection(id)
}

const onHome = () => {
  closeMobileMenu()
  goTop()
}

// Atualiza o fundo do header e destaca no menu a seção que está na tela
const updateOnScroll = () => {
  isScrolled.value = window.scrollY > 24

  if (route.path !== '/') {
    activeSection.value = ''
    return
  }

  const readingLine = window.innerHeight * 0.35
  let current = ''
  for (const { id } of links) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= readingLine) current = id
  }
  activeSection.value = current
}

let ticking = false
const onScroll = () => {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    updateOnScroll()
    ticking = false
  })
}

const onKeydown = (event) => {
  if (event.key === 'Escape') closeMobileMenu()
}

watch(
  () => route.path,
  () => {
    closeMobileMenu()
    nextTick(updateOnScroll)
  }
)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  updateOnScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--header-h);
  z-index: 1000;
  display: flex;
  align-items: center;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: var(--transition);
}

.app-header.is-scrolled {
  background: var(--bg-secondary);
  border-bottom-color: var(--border-color);
  box-shadow: var(--card-shadow);
}

/* Efeito translúcido (a variável --bg-secondary-rgb agora existe nos dois temas) */
@supports (backdrop-filter: blur(10px)) {
  .app-header.is-scrolled {
    background: rgba(var(--bg-secondary-rgb), 0.88);
    backdrop-filter: blur(12px);
  }
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.logo a {
  text-decoration: none;
}

.logo-text {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.03em;
}

.logo-dot {
  color: var(--brand-accent);
}

.desktop-nav ul {
  display: flex;
  gap: 2rem;
}

.desktop-nav a {
  position: relative;
  display: inline-block;
  padding: 0.4rem 0;
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.95rem;
  transition: var(--transition);
}

.desktop-nav a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--brand-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
}

.desktop-nav a:hover {
  color: var(--accent-text);
}

.desktop-nav a.active {
  color: var(--text-primary);
}

.desktop-nav a.active::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.75rem 0.5rem; /* área de toque maior */
}

.hamburger {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--text-primary);
  position: relative;
  transition: var(--transition);
}

.hamburger::before,
.hamburger::after {
  content: '';
  position: absolute;
  width: 24px;
  height: 2px;
  background-color: var(--text-primary);
  transition: var(--transition);
}

.hamburger::before { top: -7px; }
.hamburger::after { bottom: -7px; }

.hamburger.is-active { background-color: transparent; }
.hamburger.is-active::before { top: 0; transform: rotate(45deg); }
.hamburger.is-active::after { bottom: 0; transform: rotate(-45deg); }

.mobile-nav {
  display: none;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  padding: 0.5rem 0 1.25rem;
  box-shadow: var(--card-shadow);
}

.mobile-nav ul {
  display: flex;
  flex-direction: column;
}

.mobile-nav a:not(.btn) {
  display: block;
  padding: 1rem 1.25rem;
  color: var(--text-primary);
  font-weight: 500;
  transition: var(--transition);
}

.mobile-nav a:not(.btn):hover {
  background: var(--bg-primary);
  color: var(--accent-text);
}

.mobile-cta {
  padding: 0.75rem 1.25rem 0;
}

.mobile-cta .btn {
  width: 100%;
}

/* Responsividade */
@media (max-width: 900px) {
  .desktop-nav { display: none; }
  .header-cta { display: none; }
  .mobile-menu-btn { display: block; }
  .mobile-nav { display: block; position: absolute; top: 100%; left: 0; width: 100%; }
}

/* Animação Slide Down Menu Mobile */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: max-height 0.3s ease-in-out, opacity 0.3s ease-in-out;
  max-height: 420px;
  overflow: hidden;
}

.slide-down-enter-from,
.slide-down-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
