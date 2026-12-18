<template>
  <section id="sobre" class="section about-section" aria-labelledby="about-title">
    <div class="container">
      <div class="about-grid">
        <!-- Foto e dados rápidos -->
        <figure class="about-visual">
          <div class="photo-wrap">
            <div class="photo-frame">
              <img
                v-if="photo"
                :src="photo"
                alt="Foto de Lucas Rosá"
                class="photo-img"
                width="880"
                height="1100"
                loading="lazy"
              />

              <!-- Enquanto a foto não chega, um espaço reservado com a identidade do site -->
              <div v-else class="photo-placeholder" role="img" aria-label="Foto de Lucas Rosá (em breve)">
                <div class="placeholder-contours" aria-hidden="true">
                  <ContourLines />
                </div>
                <span class="placeholder-initials" aria-hidden="true">LR</span>
              </div>
            </div>

            <!-- Marcas de corte, como as da planta técnica -->
            <span class="tech-accent top-right" aria-hidden="true"></span>
            <span class="tech-accent bottom-left" aria-hidden="true"></span>
          </div>

          <figcaption class="photo-caption">
            <p class="caption-name">Lucas Rosá</p>
            <p class="caption-role">Desenhista Técnico e Projetista</p>

            <ul class="quick-facts">
              <li>
                <span class="fact-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                </span>
                Engenharia Ambiental e Sanitária, UniSociesc
              </li>
              <li>
                <span class="fact-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
                </span>
                Atuação em topografia desde 2024
              </li>
            </ul>
          </figcaption>
        </figure>

        <!-- Texto -->
        <div class="about-content">
          <h2 id="about-title" class="section-title">Sobre mim</h2>

          <div class="bio">
            <p class="bio-lead">
              Sou Lucas Rosá, estudante de Engenharia Ambiental e Sanitária pela UniSociesc, com atuação na área de topografia desde 2024. Atualmente, trabalho na Schwarz Topografia e Projetos como desenhista técnico.
            </p>
            <p>
              No meu dia a dia, atuo no processamento de dados coletados em campo e na elaboração de desenhos técnicos no AutoCAD, participando de projetos de retificação, desmembramento, unificação, usucapião e terraplanagem.
            </p>
            <p>
              Minha atuação acompanha as diferentes etapas dos processos, desde o levantamento e processamento dos dados até a elaboração e entrega dos mapas, incluindo o acompanhamento junto às prefeituras e aos Cartórios de Registro de Imóveis, até a conclusão do processo e a entrega da matrícula atualizada ao cliente. Também mantenho contato direto com os clientes, esclarecendo dúvidas e acompanhando o andamento dos processos para contribuir com sua conclusão.
            </p>
            <p>
              Minha experiência foi construída principalmente na prática, aprendendo e desenvolvendo novas habilidades ao longo do trabalho. Gosto de aprender coisas novas, enfrentar desafios e ampliar meus conhecimentos, buscando evoluir profissionalmente e contribuir cada vez mais com a equipe e os projetos dos quais participo.
            </p>
          </div>

          <div class="areas">
            <h3 class="areas-label">Projetos em que atuo</h3>
            <ul class="areas-list">
              <li v-for="area in areas" :key="area">{{ area }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Etapas do processo -->
      <div class="process">
        <header class="process-head">
          <h3>Do levantamento à matrícula</h3>
          <p>As etapas que acompanho, do campo até a entrega ao cliente.</p>
        </header>

        <ol class="steps">
          <li v-for="(step, i) in steps" :key="step.title" class="step">
            <span class="step-marker" aria-hidden="true">{{ i + 1 }}</span>
            <div class="step-body">
              <h4>{{ step.title }}</h4>
              <p>{{ step.text }}</p>
            </div>
          </li>
        </ol>

        <p class="process-note">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          Em todas as etapas, mantenho contato direto com o cliente para esclarecer dúvidas e acompanhar o andamento do processo.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import ContourLines from './ContourLines.vue'

// COMO COLOCAR A FOTO:
// 1) salve a imagem em src/assets (ex.: lucas-sobre.jpg, em retrato, proporção 4:5)
// 2) troque a linha "const photo = ''" por:
//      import photo from '../assets/lucas-sobre.jpg'
//    (o import vai junto dos outros, no topo deste bloco)
const photo = ''

const areas = ['Retificação', 'Desmembramento', 'Unificação', 'Usucapião', 'Terraplanagem']

const steps = [
  {
    title: 'Levantamento e dados',
    text: 'Processamento dos dados coletados em campo.'
  },
  {
    title: 'Desenhos e mapas',
    text: 'Elaboração dos desenhos técnicos no AutoCAD e entrega dos mapas.'
  },
  {
    title: 'Prefeituras e cartórios',
    text: 'Acompanhamento do processo junto às prefeituras e aos Cartórios de Registro de Imóveis.'
  },
  {
    title: 'Matrícula atualizada',
    text: 'Conclusão do processo e entrega da matrícula atualizada ao cliente.'
  }
]
</script>

<style scoped>
.about-section {
  background-color: var(--bg-secondary);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(2.5rem, 6vw, 5rem);
  align-items: start;
}

/* ---------------------------------------------------------------
   Foto
   --------------------------------------------------------------- */
.about-visual {
  width: 100%;
  max-width: 440px;
  margin: 0;
}

.photo-wrap {
  position: relative;
}

.photo-frame {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-contours {
  position: absolute;
  inset: 0;
  color: var(--brand-blue);
  opacity: 0.28;
}

.placeholder-initials {
  position: relative;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 3rem + 3vw, 5rem);
  font-weight: 800;
  letter-spacing: -0.04em;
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

.photo-caption {
  margin-top: 1.75rem;
}

.caption-name {
  margin: 0;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.caption-role {
  margin: 0.15rem 0 1.25rem;
  font-size: 1rem;
}

.quick-facts {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border-color);
}

.quick-facts li {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.fact-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  background-color: var(--accent-soft);
  border-radius: 50%;
  color: var(--brand-accent);
}

/* ---------------------------------------------------------------
   Texto
   --------------------------------------------------------------- */
.about-content {
  min-width: 0;
}

.about-content .section-title {
  margin-bottom: 1.5rem;
}

.bio {
  max-width: 64ch;
}

.bio p {
  font-size: 1.05rem;
  line-height: 1.75;
}

.bio .bio-lead {
  color: var(--text-primary);
  font-size: clamp(1.15rem, 1.05rem + 0.5vw, 1.35rem);
  line-height: 1.6;
}

.areas {
  margin-top: 2rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--border-color);
}

.areas-label {
  margin-bottom: 0.9rem;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0;
}

.areas-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.areas-list li {
  padding: 0.5rem 1.05rem;
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--text-primary);
  font-size: 0.925rem;
  font-weight: 500;
}

/* ---------------------------------------------------------------
   Etapas do processo
   --------------------------------------------------------------- */
.process {
  margin-top: clamp(3rem, 7vw, 5rem);
  padding: clamp(1.5rem, 4vw, 3rem);
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.process-head h3 {
  margin-bottom: 0.35rem;
  font-size: clamp(1.35rem, 1.15rem + 0.8vw, 1.75rem);
}

.process-head p {
  margin: 0;
}

.steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.step {
  position: relative;
}

.step-marker {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background-color: var(--brand-accent);
  border-radius: 50%;
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 800;
}

/* Linha que liga uma etapa à próxima */
.step:not(:last-child)::before {
  content: '';
  position: absolute;
  top: 21px;
  left: 56px;
  width: calc(100% - 44px);
  height: 2px;
  background-color: var(--border-color);
}

.step-body {
  margin-top: 1.1rem;
}

.step-body h4 {
  margin-bottom: 0.4rem;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
}

.step-body p {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
}

.process-note {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
  margin: 2rem 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
  color: var(--text-primary);
  font-size: 0.975rem;
  line-height: 1.6;
}

.process-note svg {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: var(--brand-accent);
}

/* ---------------------------------------------------------------
   Responsivo
   --------------------------------------------------------------- */
/* Foto e texto lado a lado */
@media (min-width: 992px) {
  .about-grid {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  }

  .about-visual {
    position: sticky;
    top: calc(var(--header-h) + 2rem);
  }
}

/* Etapas em coluna, com a linha na vertical */
@media (max-width: 900px) {
  .steps {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }

  .step {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
  }

  .step-marker {
    flex-shrink: 0;
  }

  .step-body {
    margin-top: 0.2rem;
  }

  .step:not(:last-child)::before {
    top: 56px;
    left: 21px;
    width: 2px;
    height: calc(100% - 44px + 0.25rem);
  }
}

@media (max-width: 576px) {
  .tech-accent.top-right {
    right: -6px;
  }

  .tech-accent.bottom-left {
    left: -6px;
  }
}
</style>