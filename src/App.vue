<template>
  <div class="app-wrapper">
    <a href="#main" class="skip-link" @click.prevent="focusMain">Pular para o conteúdo</a>

    <AppHeader />

    <!-- O router-view carrega a HomeView ou a ProjectDetailView dependendo da URL -->
    <main id="main" class="main-content" tabindex="-1">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

// href="#main" quebraria o roteador; focamos o <main> manualmente.
const focusMain = () => {
  const main = document.getElementById('main')
  main?.focus({ preventScroll: false })
  main?.scrollIntoView()
}
</script>

<style>
/* Estilos globais estruturais */
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color var(--transition), color var(--transition);
}

.main-content {
  flex-grow: 1;
}

.main-content:focus {
  outline: none;
}

/* Transição suave entre as páginas (Home -> Detalhes do Projeto) */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
