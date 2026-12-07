// Dados do profissional em um lugar só.

export const site = {
  ownerName: 'Nome do Profissional',

  // Único contato do site: aparece no início da página, ao lado da foto de capa.
  email: 'contato@topografia.pro',

  // Deixe vazio ('') para esconder o ícone no rodapé até ter o link real.
  social: {
    instagram: '',
    linkedin: ''
  }
}

export const mailHref = `mailto:${site.email}`
