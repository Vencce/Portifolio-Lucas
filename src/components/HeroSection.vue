<template>
  <section class="hero-section">
    <div class="container hero-container">
      
      <div class="hero-content">
        <span class="hero-badge">Topografia & Engenharia</span>
        
        <h1 class="hero-title">
          Olá, sou <span class="highlight-name">[Seu Nome]</span><br/>
          Profissional de Topografia e Levantamentos Técnicos.
        </h1>
        
        <p class="hero-subtitle">
          Precisão, tecnologia e confiança em cada levantamento. Especialista em coleta de dados espaciais para projetos de engenharia, arquitetura e georreferenciamento.
        </p>
        
        <div class="hero-actions">
          <a href="#projetos" class="btn btn-primary">Conhecer Projetos</a>
          <a href="#contato" class="btn btn-outline">Entrar em Contato</a>
        </div>

        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-number">+[X]</span>
            <span class="stat-label">Anos de Exp.</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">+[Y]</span>
            <span class="stat-label">Projetos Entregues</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">Alta</span>
            <span class="stat-label">Precisão Técnica</span>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="image-wrapper">
          <img 
            src="https://via.placeholder.com/600x700.png?text=Sua+Foto+Profissional+Aqui" 
            alt="Profissional de topografia realizando levantamento em campo" 
            class="hero-image"
          />
          <div class="tech-accent top-right"></div>
          <div class="tech-accent bottom-left"></div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.hero-section {
  padding: 8rem 0 4rem;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background-color: var(--bg-primary);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  min-width: 0;
}

.hero-badge {
  align-self: flex-start;
  background-color: rgba(197, 48, 48, 0.1);
  color: var(--brand-accent);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.hero-title {
  font-size: 3rem;
  line-height: 1.2;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.highlight-name {
  color: var(--brand-blue);
}

.hero-subtitle {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  border-radius: var(--radius-md);
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition);
  text-align: center;
}

.btn-primary {
  background-color: var(--brand-accent);
  color: #ffffff;
  border: 1px solid var(--brand-accent);
}

.btn-primary:hover {
  background-color: var(--brand-blue);
  border-color: var(--brand-blue);
  color: #ffffff;
}

.btn-outline {
  background-color: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.btn-outline:hover {
  border-color: var(--text-primary);
  background-color: var(--bg-secondary);
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.hero-visual {
  position: relative;
  min-width: 0;
}

.image-wrapper {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--card-shadow);
}

.hero-image {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  aspect-ratio: 4/5;
}

.tech-accent {
  position: absolute;
  width: 40px;
  height: 40px;
  border: 2px solid var(--brand-accent);
  opacity: 0.8;
}

.tech-accent.top-right {
  top: 1rem;
  right: 1rem;
  border-bottom: none;
  border-left: none;
}

.tech-accent.bottom-left {
  bottom: 1rem;
  left: 1rem;
  border-top: none;
  border-right: none;
}

@media (max-width: 1024px) {
  .hero-title {
    font-size: 2.5rem;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 1.25rem;
  }

  .hero-section {
    padding: 6rem 0 3rem;
  }

  .hero-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero-content {
    align-items: center;
    text-align: center;
  }

  .hero-badge {
    align-self: center;
  }

  .hero-title {
    font-size: 2.1rem;
  }

  .hero-actions {
    flex-direction: column;
    width: 100%;
  }

  .btn {
    width: 100%;
  }

  .hero-stats {
    justify-content: center;
    gap: 1.5rem;
    width: 100%;
  }

  .image-wrapper {
    max-width: 500px;
    margin: 0 auto;
  }
}
</style>