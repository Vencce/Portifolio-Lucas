<template>
  <div v-if="project" class="project-detail">
    <header class="detail-header">
      <router-link to="/" class="back-link">← Voltar aos projetos</router-link>
      <h1>{{ project.title }}</h1>
      <div class="meta-tags">
        <span class="tag">{{ project.category }}</span>
        <span class="tag" v-if="project.location">📍 {{ project.location }}</span>
      </div>
    </header>

    <div class="content-grid">
      <!-- Descrição Técnica -->
      <section class="technical-details">
        <h3>Ficha Técnica</h3>
        <p><strong>Objetivo:</strong> {{ project.description }}</p>
        <p><strong>Métodos:</strong> {{ project.methods }}</p>
        <p><strong>Equipamentos:</strong> {{ project.equipment }}</p>
        <div class="observations" v-if="project.observations">
          <h4>Observações Técnicas</h4>
          <p>{{ project.observations }}</p>
        </div>
      </section>

      <!-- Galeria -->
      <section class="gallery">
        <img v-for="(img, idx) in project.gallery" :key="idx" :src="img" alt="Imagem do projeto" class="gallery-img" />
      </section>
    </div>

    <!-- Área de Comentários / Contato Específico -->
    <section class="project-comments">
      <h3>Ficou com dúvidas sobre este levantamento?</h3>
      <p>Devido à privacidade técnica, discussões abertas estão desabilitadas. Envie uma mensagem direta referente a este projeto.</p>
      
      <form @submit.prevent="requestQuote" class="comment-form">
        <input type="text" v-model="form.name" placeholder="Seu Nome" required />
        <textarea v-model="form.message" placeholder="Sua dúvida ou solicitação de orçamento..." required></textarea>
        <button type="submit" class="btn-primary">Solicitar orçamento para serviço semelhante</button>
      </form>
    </section>
  </div>
  <div v-else class="not-found">
    <h2>Projeto não encontrado.</h2>
    <router-link to="/">Voltar ao início</router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { projects } from '../data/projects'

const route = useRoute()
const project = computed(() => projects.find(p => p.slug === route.params.slug))

const form = ref({ name: '', message: '' })

const requestQuote = () => {
  // Integração com WhatsApp
  const phone = 'SEU_NUMERO_AQUI'; // Ex: 5511999999999
  const text = `Olá, meu nome é ${form.value.name}. Gostaria de falar sobre o projeto "${project.value.title}". ${form.value.message}`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
}
</script>

<style scoped>
.project-detail { max-width: 1200px; margin: 0 auto; padding: 4rem 2rem; }
.detail-header { margin-bottom: 3rem; }
.back-link { color: var(--brand-accent); text-decoration: none; margin-bottom: 1rem; display: inline-block; }
.meta-tags { display: flex; gap: 1rem; margin-top: 1rem; }
.tag { background: var(--bg-secondary); padding: 0.5rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); font-size: 0.9rem; }
.content-grid { display: grid; grid-template-columns: 1fr; gap: 3rem; }

@media (min-width: 768px) {
  .content-grid { grid-template-columns: 1fr 1fr; }
}

.technical-details { background: var(--bg-secondary); padding: 2rem; border-radius: var(--radius-lg); border: 1px solid var(--border-color); }
.technical-details p { margin-bottom: 1rem; color: var(--text-secondary); line-height: 1.6; }
.observations { margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--border-color); }

.gallery { display: grid; gap: 1rem; }
.gallery-img { width: 100%; border-radius: var(--radius-md); object-fit: cover; transition: var(--transition); cursor: pointer; }
.gallery-img:hover { transform: scale(1.02); }

.project-comments { margin-top: 4rem; padding: 3rem; background: var(--bg-secondary); border-radius: var(--radius-lg); text-align: center; }
.comment-form { display: flex; flex-direction: column; gap: 1rem; max-width: 600px; margin: 2rem auto 0; }
.comment-form input, .comment-form textarea { padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); background: var(--bg-primary); color: var(--text-primary); }
.btn-primary { background: var(--brand-accent); color: white; padding: 1rem 2rem; border: none; border-radius: var(--radius-md); cursor: pointer; font-weight: bold; transition: var(--transition); }
.btn-primary:hover { background: var(--brand-blue); }
</style>