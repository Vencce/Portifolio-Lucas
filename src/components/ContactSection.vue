<template>
  <section id="contato" class="section contact-section" aria-labelledby="contact-title">
    <div class="container">
      <div class="section-header">
        <h2 id="contact-title" class="section-title">Solicite um orçamento</h2>
        <p class="section-subtitle">
          Entre em contato para discutirmos as necessidades do seu projeto e encontrarmos a melhor solução em topografia.
        </p>
      </div>

      <div class="contact-content">
        <div class="contact-info">
          <!-- WhatsApp / telefone (clicável: abre o WhatsApp) -->
          <a class="info-card is-link" :href="whatsappLink()" target="_blank" rel="noopener noreferrer">
            <div class="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div>
              <h3>WhatsApp / Telefone</h3>
              <p>{{ site.phoneDisplay }}</p>
            </div>
          </a>

          <!-- E-mail (clicável) -->
          <a class="info-card is-link" :href="mailHref">
            <div class="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </div>
            <div>
              <h3>E-mail</h3>
              <p>{{ site.email }}</p>
            </div>
          </a>

          <!-- Atendimento (informativo) -->
          <div class="info-card">
            <div class="info-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <div>
              <h3>Atendimento</h3>
              <p>{{ site.hours }}</p>
              <p>{{ site.serviceArea }}</p>
            </div>
          </div>
        </div>

        <div class="contact-form-wrapper">
          <form class="contact-form" @submit.prevent="submitForm">
            <div class="form-group">
              <label for="name">Nome completo</label>
              <input
                id="name"
                v-model.trim="form.name"
                type="text"
                name="name"
                autocomplete="name"
                required
                placeholder="Digite seu nome"
              />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="phone">Telefone / WhatsApp</label>
                <input
                  id="phone"
                  :value="form.phone"
                  type="tel"
                  name="tel"
                  inputmode="tel"
                  autocomplete="tel-national"
                  required
                  maxlength="15"
                  pattern="\(\d{2}\) \d{4,5}-\d{4}"
                  title="Informe o DDD e o número. Ex.: (11) 99999-9999"
                  placeholder="(00) 00000-0000"
                  @input="onPhoneInput"
                />
              </div>
              <div class="form-group">
                <label for="email">E-mail <span class="optional">(opcional)</span></label>
                <input
                  id="email"
                  v-model.trim="form.email"
                  type="email"
                  name="email"
                  autocomplete="email"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="service">Tipo de serviço</label>
              <select id="service" v-model="form.service" name="service" required>
                <option value="" disabled>Selecione uma opção</option>
                <option v-for="service in services" :key="service.id" :value="service.title">
                  {{ service.title }}
                </option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message">Descrição da necessidade</label>
              <textarea
                id="message"
                v-model.trim="form.message"
                name="message"
                rows="5"
                required
                placeholder="Descreva brevemente o que você precisa (local, tamanho aproximado da área, prazo)..."
              ></textarea>
            </div>

            <button type="submit" class="btn btn-primary btn-submit">
              Enviar via WhatsApp
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </button>

            <p v-if="!sentLink" class="form-note">
              Ao enviar, abrimos o WhatsApp com a sua mensagem já preenchida.
            </p>

            <p v-else class="form-feedback" role="status">
              Abrimos o WhatsApp em uma nova aba. Se ele não abriu,
              <a :href="sentLink" target="_blank" rel="noopener noreferrer">toque aqui para enviar a mensagem</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue'
import { site, mailHref, whatsappLink } from '../config/site'
import { services } from '../data/services'
import { useContactStore } from '../stores/contact'

const contactStore = useContactStore()

const emptyForm = () => ({ name: '', phone: '', email: '', service: '', message: '' })
const form = ref(emptyForm())
const sentLink = ref('')

// Quando a pessoa clica em "Pedir orçamento" num serviço, o tipo já vem selecionado
watch(
  () => contactStore.requestedService,
  (title) => {
    if (!title) return
    form.value.service = title
    sentLink.value = ''
    contactStore.clearRequest()
  },
  { immediate: true }
)

// Máscara de telefone brasileiro: (11) 99999-9999
const formatPhone = (value) => {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

const onPhoneInput = (event) => {
  form.value.phone = formatPhone(event.target.value)
  event.target.value = form.value.phone
}

// Os campos obrigatórios são validados pelo próprio navegador (atributo "required"),
// com mensagens no campo, no lugar do alert() que existia antes.
const submitForm = () => {
  const { name, phone, email, service, message } = form.value

  const lines = [`Olá, meu nome é ${name}.`, `*Telefone/WhatsApp:* ${phone}`]
  if (email) lines.push(`*E-mail:* ${email}`)
  lines.push(`*Serviço desejado:* ${service}`, '', '*Mensagem:*', message)

  const url = whatsappLink(lines.join('\n'))
  window.open(url, '_blank', 'noopener')

  sentLink.value = url
  form.value = emptyForm()
}
</script>

<style scoped>
.contact-section {
  background-color: var(--bg-secondary);
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: start;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-card {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.4rem 1.5rem;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  color: inherit;
  transition: var(--transition);
}

/* Só os cartões clicáveis reagem ao hover */
.info-card.is-link:hover {
  border-color: var(--brand-accent);
  box-shadow: var(--card-shadow);
  color: inherit;
}

.info-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 0.9rem;
  background-color: var(--accent-soft);
  color: var(--brand-accent);
  border-radius: 50%;
}

.info-card h3 {
  margin-bottom: 0.35rem;
  font-size: 1.05rem;
}

.info-card p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
}

.contact-form-wrapper {
  padding: clamp(1.5rem, 4vw, 3rem);
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--card-shadow);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.4rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}

.form-group label {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
}

.optional {
  font-weight: 400;
  color: var(--text-secondary);
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.8rem 1rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 1rem;
  transition: var(--transition);
}

.form-group textarea {
  resize: vertical;
  min-height: 7.5rem;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-secondary);
  opacity: 0.7;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--brand-blue);
  box-shadow: 0 0 0 3px var(--blue-soft);
}

/* Erro só depois que a pessoa interagiu com o campo */
.form-group input:user-invalid,
.form-group select:user-invalid,
.form-group textarea:user-invalid {
  border-color: var(--brand-red);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.btn-submit {
  width: 100%;
  margin-top: 0.25rem;
  padding: 1rem 2rem;
  font-size: 1.05rem;
}

.form-note,
.form-feedback {
  margin: 0;
  font-size: 0.9rem;
  text-align: center;
}

.form-feedback {
  padding: 0.9rem 1rem;
  background-color: var(--green-soft);
  border: 1px solid var(--brand-green);
  border-radius: var(--radius-md);
  color: var(--text-primary);
}

.form-feedback a {
  color: var(--text-primary);
  font-weight: 600;
  text-decoration: underline;
}

@media (max-width: 992px) {
  .contact-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
