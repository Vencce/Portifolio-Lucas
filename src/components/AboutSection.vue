<template>
  <section id="sobre" class="section about-section" aria-labelledby="about-title">
    <div class="container">
      <div class="about-grid">
        <div class="about-heading">
          <h2 id="about-title" class="section-title">Sobre mim</h2>
          <p class="professional-title">Tecnólogo em Topografia &amp; Georreferenciamento</p>
        </div>

        <div class="about-content">
          <div class="bio">
            <p class="bio-lead">
              Sou um profissional dedicado à precisão espacial e à entrega de dados confiáveis para projetos de engenharia, arquitetura e regularização fundiária.
            </p>
            <p>
              Minha atuação é pautada pelo rigor técnico, cumprimento de prazos e pela utilização das melhores tecnologias disponíveis no mercado para garantir que seu projeto inicie com a base mais sólida possível: a realidade do terreno.
            </p>
            <p>
              [Conte aqui um pouco da sua trajetória: onde começou, os tipos de obra e de cliente que já atendeu e o que diferencia o seu trabalho em campo.]
            </p>
          </div>

          <ul class="credentials-grid">
            <li class="credential-item">
              <div class="icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <div>
                <h3>Formação técnica</h3>
                <p>Tecnologia em Topografia / Engenharia [Sua Instituição]</p>
              </div>
            </li>

            <li class="credential-item">
              <div class="icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <div>
                <h3>Credenciamento</h3>
                <p>Credenciado INCRA para Georreferenciamento de Imóveis Rurais</p>
              </div>
            </li>
          </ul>

          <div class="equipment-section">
            <h3>Tecnologia e equipamentos</h3>
            <ul class="equipment-tags">
              <li class="tag">Estação Total [Marca/Modelo]</li>
              <li class="tag">Receptor GNSS RTK [Marca]</li>
              <li class="tag">Drone [Marca/Modelo]</li>
              <li class="tag">AutoCAD Civil 3D</li>
              <li class="tag">QGIS</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-section {
  background-color: var(--bg-primary);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
}

.about-heading .section-title {
  margin-bottom: 0.6rem;
}

.professional-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
}

.about-content {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  min-width: 0;
}

.bio {
  max-width: 62ch;
}

.bio p {
  font-size: 1.05rem;
  line-height: 1.75;
}

.bio .bio-lead {
  color: var(--text-primary);
  font-size: clamp(1.15rem, 1.05rem + 0.5vw, 1.35rem);
  line-height: 1.55;
}

.bio p:last-child {
  margin-bottom: 0;
}

/* Itens informativos (não clicáveis): sem efeito de hover, para não parecerem botões */
.credentials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.credential-item {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.25rem 1.5rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
}

.icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 0.9rem;
  background-color: var(--accent-soft);
  color: var(--brand-accent);
  border-radius: 50%;
}

.credential-item h3 {
  font-size: 1rem;
  margin-bottom: 0.25rem;
}

.credential-item p {
  margin: 0;
  font-size: 0.925rem;
}

.equipment-section h3 {
  font-size: 1.05rem;
  margin-bottom: 0.9rem;
}

.equipment-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.tag {
  padding: 0.45rem 0.95rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 500;
}

/* Sem foto: título à esquerda e texto à direita, em duas colunas no desktop */
@media (min-width: 992px) {
  .about-grid {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.5fr);
    gap: clamp(3rem, 6vw, 5rem);
    align-items: start;
  }

  .about-heading {
    position: sticky;
    top: calc(var(--header-h) + 2rem);
  }
}

@media (min-width: 640px) {
  .credentials-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 576px) {
  .credential-item {
    padding: 1rem;
    gap: 1rem;
  }
}
</style>
