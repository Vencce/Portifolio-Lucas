<template>
  <section id="sobre" class="about-section">
    <div class="container">
      <div class="about-grid">
        
        <div class="about-visual">
          <div class="image-wrapper">
            <img 
              src="https://via.placeholder.com/600x800.png?text=Sua+Foto+Aqui" 
              alt="Retrato do profissional de topografia" 
              class="profile-img"
            />
          </div>
          <div class="experience-badge">
            <span class="years">+X</span>
            <span class="label">Anos de<br/>Experiência</span>
          </div>
        </div>

        <div class="about-content">
          <h2 class="section-title">Sobre Mim</h2>
          <h3 class="professional-title">Tecnólogo em Topografia & Georreferenciamento</h3>
          
          <div class="bio">
            <p>
              Sou um profissional dedicado à precisão espacial e à entrega de dados confiáveis para projetos de engenharia, arquitetura e regularização fundiária.
            </p>
            <p>
              Minha atuação é pautada pelo rigor técnico, cumprimento de prazos e pela utilização das melhores tecnologias disponíveis no mercado para garantir que seu projeto inicie com a base mais sólida possível: a realidade do terreno.
            </p>
          </div>

          <div class="credentials-grid">
            <div class="credential-item">
              <div class="icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <div>
                <h4>Formação Técnica</h4>
                <p>Tecnologia em Topografia / Engenharia [Sua Instituição]</p>
              </div>
            </div>

            <div class="credential-item">
              <div class="icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <div>
                <h4>Credenciamento</h4>
                <p>Credenciado INCRA para Georreferenciamento de Imóveis Rurais</p>
              </div>
            </div>
          </div>

          <div class="equipment-section">
            <h4>Tecnologia e Equipamentos</h4>
            <div class="equipment-tags">
              <span class="tag">Estação Total [Marca/Modelo]</span>
              <span class="tag">Receptor GNSS RTK [Marca]</span>
              <span class="tag">Drone [Marca/Modelo]</span>
              <span class="tag">AutoCAD Civil 3D</span>
              <span class="tag">QGIS</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.about-section {
  padding: 6rem 0;
  background-color: var(--bg-primary);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 5rem;
  align-items: center;
}

.about-visual {
  position: relative;
  min-width: 0;
}

.image-wrapper {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--card-shadow);
}

.profile-img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  aspect-ratio: 3/4;
}

.experience-badge {
  position: absolute;
  bottom: 1.5rem;
  right: -1.5rem;
  z-index: 2;
  background-color: var(--brand-accent);
  color: #ffffff;
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-lg);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.experience-badge .years {
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 0.4rem;
}

.experience-badge .label {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 1.3;
}

.about-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  min-width: 0;
}

.section-title {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin: 0;
}

.professional-title {
  font-size: 1.2rem;
  color: var(--brand-accent);
  font-weight: 600;
  margin-top: -1rem;
}

.bio p {
  font-size: 1.05rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 1rem;
}

.bio p:last-child {
  margin-bottom: 0;
}

.credentials-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-top: 1rem;
}

.credential-item {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.credential-item:hover {
  border-color: var(--brand-accent);
  transform: translateX(5px);
}

.icon-box {
  background-color: rgba(197, 48, 48, 0.1);
  color: var(--brand-accent);
  padding: 1rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.credential-item h4 {
  font-size: 1rem;
  color: var(--text-primary);
  margin-bottom: 0.3rem;
}

.credential-item p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin: 0;
}

.equipment-section {
  margin-top: 1rem;
}

.equipment-section h4 {
  font-size: 1.1rem;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.equipment-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.tag {
  background-color: var(--bg-secondary);
  color: var(--text-secondary);
  padding: 0.5rem 1rem;
  border-radius: 30px;
  font-size: 0.9rem;
  font-weight: 500;
  border: 1px solid var(--border-color);
}

@media (max-width: 1024px) {
  .about-grid {
    gap: 3.5rem;
  }

  .experience-badge {
    right: -1rem;
    bottom: 1rem;
  }
}

@media (max-width: 992px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 4rem;
  }
  
  .about-visual {
    max-width: 500px;
    width: 100%;
    margin: 0 auto;
  }

  .experience-badge {
    right: 1rem;
    bottom: 1rem;
  }
  
  .about-content {
    text-align: center;
  }
  
  .credentials-grid {
    text-align: left;
  }
  
  .equipment-tags {
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .container {
    padding: 0 1.25rem;
  }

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