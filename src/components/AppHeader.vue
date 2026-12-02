<template>
  <header class="app-header" :class="{ 'is-scrolled': isScrolled }">
    <div class="container header-container">
      
      <!-- Logo / Nome Profissional -->
      <div class="logo">
        <router-link to="/">
          <!-- Substitua por uma tag <img> quando tiver sua logo -->
          <span class="logo-text">Topografia<span class="logo-dot">.</span>Pro</span>
        </router-link>
      </div>

      <!-- Navegação Desktop -->
      <nav class="desktop-nav">
        <ul>
          <li><router-link to="/">Início</router-link></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#projetos">Projetos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>

      <!-- Ações (Tema e Menu Mobile) -->
      <div class="header-actions">
        <ThemeToggle />
        
        <button 
          class="mobile-menu-btn" 
          @click="toggleMobileMenu"
          aria-label="Menu"
        >
          <span class="hamburger" :class="{ 'is-active': isMobileMenuOpen }"></span>
        </button>
      </div>
    </div>

    <!-- Navegação Mobile -->
    <transition name="slide-down">
      <nav v-if="isMobileMenuOpen" class="mobile-nav">
        <ul>
          <li><router-link to="/" @click="closeMobileMenu">Início</router-link></li>
          <li><a href="#sobre" @click="closeMobileMenu">Sobre</a></li>
          <li><a href="#servicos" @click="closeMobileMenu">Serviços</a></li>
          <li><a href="#projetos" @click="closeMobileMenu">Projetos</a></li>
          <li><a href="#contato" @click="closeMobileMenu">Contato</a></li>
        </ul>
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: transparent;
  transition: var(--transition);
  padding: 1.5rem 0;
}

.app-header.is-scrolled {
  background: var(--bg-secondary);
  box-shadow: var(--card-shadow);
  padding: 1rem 0;
}

/* O uso do backdrop-filter para efeito translúcido na referência */
@supports (backdrop-filter: blur(10px)) {
  .app-header.is-scrolled {
    background: rgba(var(--bg-secondary-rgb, 255, 255, 255), 0.9);
    backdrop-filter: blur(10px);
  }
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo a {
  text-decoration: none;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.5px;
}

.logo-dot {
  color: var(--brand-accent);
}

.desktop-nav ul {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.desktop-nav a {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.95rem;
  transition: var(--transition);
}

.desktop-nav a:hover,
.desktop-nav a.router-link-active {
  color: var(--brand-accent);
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
  padding: 0.5rem;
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

.hamburger::before { top: -6px; }
.hamburger::after { bottom: -6px; }

.hamburger.is-active { background-color: transparent; }
.hamburger.is-active::before { top: 0; transform: rotate(45deg); }
.hamburger.is-active::after { bottom: 0; transform: rotate(-45deg); }

.mobile-nav {
  display: none;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 1rem 0;
  box-shadow: var(--card-shadow);
}

.mobile-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
}

.mobile-nav a {
  display: block;
  padding: 1rem 2rem;
  color: var(--text-primary);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
}

.mobile-nav a:hover {
  background: var(--bg-primary);
  color: var(--brand-accent);
}

/* Responsividade */
@media (max-width: 768px) {
  .desktop-nav { display: none; }
  .mobile-menu-btn { display: block; }
  .mobile-nav { display: block; position: absolute; top: 100%; left: 0; width: 100%; }
}

/* Animação Slide Down Menu Mobile */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: max-height 0.3s ease-in-out, opacity 0.3s ease-in-out;
  max-height: 300px;
  overflow: hidden;
}
.slide-down-enter-from,
.slide-down-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>