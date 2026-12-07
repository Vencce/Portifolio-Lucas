<template>
  <footer class="app-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <div class="logo">
            <router-link to="/" aria-label="Topografia.Pro, ir para o início" @click="goTop">
              <span class="logo-text">Topografia<span class="logo-dot">.</span>Pro</span>
            </router-link>
          </div>
          <p class="brand-desc">
            Precisão e tecnologia a serviço da engenharia e georreferenciamento. Soluções topográficas completas para o seu projeto.
          </p>
          <div v-if="site.social.instagram || site.social.linkedin" class="social-links">
            <a v-if="site.social.instagram" :href="site.social.instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a v-if="site.social.linkedin" :href="site.social.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>

        <nav class="footer-links" aria-label="Rodapé: navegação">
          <h3>Navegação</h3>
          <ul>
            <li><router-link to="/" @click="goTop">Início</router-link></li>
            <li><a :href="hrefFor('sobre')" @click.prevent="goToSection('sobre')">Sobre mim</a></li>
            <li><a :href="hrefFor('projetos')" @click.prevent="goToSection('projetos')">Portfólio</a></li>
          </ul>
        </nav>

        <nav class="footer-links" aria-label="Rodapé: serviços">
          <h3>Serviços</h3>
          <ul>
            <li v-for="service in services" :key="service.id">
              <a :href="hrefFor('servicos')" @click.prevent="goToSection('servicos')">{{ service.title }}</a>
            </li>
          </ul>
        </nav>

      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} {{ site.ownerName }}. Todos os direitos reservados.</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { site } from '../config/site'
import { services } from '../data/services'
import { useSectionNav } from '../composables/useSectionNav'

const { hrefFor, goToSection, goTop } = useSectionNav()
const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.app-footer {
  background-color: var(--bg-primary);
  border-top: 1px solid var(--border-color);
  padding: 4rem 0 2rem;
  color: var(--text-secondary);
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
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

.brand-desc {
  max-width: 32rem;
  margin: 1.25rem 0 1.5rem;
  line-height: 1.6;
  font-size: 0.95rem;
}

.social-links {
  display: flex;
  gap: 0.75rem;
}

.social-links a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  transition: var(--transition);
}

.social-links a:hover {
  background-color: var(--brand-accent);
  color: #ffffff;
  border-color: var(--brand-accent);
}

.footer-links h3 {
  font-size: 1.05rem;
  color: var(--text-primary);
  margin-bottom: 1.25rem;
  font-weight: 700;
}

.footer-links ul {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.footer-links a {
  color: var(--text-secondary);
  font-size: 0.95rem;
  transition: var(--transition);
}

.footer-links a:hover {
  color: var(--accent-text);
}

.footer-bottom {
  border-top: 1px solid var(--border-color);
  padding-top: 2rem;
  font-size: 0.9rem;
}

.footer-bottom p {
  margin: 0;
}

@media (max-width: 992px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 576px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
