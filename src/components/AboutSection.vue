<template>
  <section id="sobre" class="section about-section" aria-labelledby="about-title">
    <div class="container">
      <div class="about-grid">
        <div class="about-visual">
          <div class="image-wrapper">
            <img
              src="https://via.placeholder.com/600x800.png?text=Sua+Foto+Aqui"
              alt="Retrato do profissional de topografia"
              class="profile-img"
              width="600"
              height="800"
              loading="lazy"
            />
          </div>
          <div class="experience-badge">
            <span class="years">+X</span>
            <span class="label">Anos de experiência</span>
          </div>
        </div>

        <div class="about-content">
          <div class="about-heading">
            <h2 id="about-title" class="section-title">Sobre mim</h2>
            <p class="professional-title">Tecnólogo em Topografia &amp; Georreferenciamento</p>
          </div>

          <div class="bio">
            <p>
              Sou um profissional dedicado à precisão espacial e à entrega de dados confiáveis para projetos de engenharia, arquitetura e regularização fundiária.
            </p>
            <p>
              Minha atuação é pautada pelo rigor técnico, cumprimento de prazos e pela utilização das melhores tecnologias disponíveis no mercado para garantir que seu projeto inicie com a base mais sólida possível: a realidade do terreno.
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
  grid-template-columns: 1fr 1.2fr;
  gap: clamp(3rem, 6vw, 5rem);
  align-items: center;
}

.about-visual {
  position: relative;
  min-width: 0;
}

.image-wrapper {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background-color: var(--bg-secondary);
  box-shadow: var(--card-shadow);
}

.profile-img {
  width: 100%;
  height: auto;
  object-fit: cover;
  aspect-ratio: 3 / 4;
}

.experience-badge {
  position: absolute;
  bottom: 1.5rem;
  right: -1.5rem;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 9.5rem;
  padding: 1.1rem 1.4rem;
  background-color: var(--brand-accent);
  color: #ffffff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.experience-badge .years {
  font-family: var(--font-display);
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 0.35rem;
}

.experience-badge .label {
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.3;
}

.about-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-width: 0;
}

.about-heading .section-title {
  margin-bottom: 0.5rem;
}

.professional-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
}

.bio {
  max-width: 60ch;
}

.bio p {
  font-size: 1.05rem;
  line-height: 1.7;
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

@media (max-width: 992px) {
  .about-grid {
    grid-template-columns: 1fr;
  }

  .about-visual {
    width: 100%;
    max-width: 460px;
  }

  .experience-badge {
    right: 1rem;
    bottom: 1rem;
  }
}

@media (max-width: 576px) {
  .credential-item {
    padding: 1rem;
    gap: 1rem;
  }

  .experience-badge {
    padding: 0.9rem 1.1rem;
    right: 0.75rem;
    bottom: 0.75rem;
  }

  .experience-badge .years {
    font-size: 1.75rem;
  }
}
</style>
