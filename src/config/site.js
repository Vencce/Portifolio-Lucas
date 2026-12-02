// Dados de contato em um lugar só.
// Antes, telefone e e-mail estavam repetidos no rodapé, na seção de contato
// e na página de projeto (com valores de exemplo diferentes em cada uma).

export const site = {
  ownerName: 'Nome do Profissional',

  // Só dígitos, com DDI + DDD + número. Ex.: 5511999999999
  whatsappNumber: '5500000000000',
  phoneDisplay: '(00) 00000-0000',

  email: 'contato@topografia.pro',
  location: 'São Bento do Sul, Santa Catarina',
  hours: 'Segunda a Sexta, 08h às 18h',
  serviceArea: 'Região de atuação principal',

  // Deixe vazio ('') para esconder o ícone no rodapé até ter o link real.
  social: {
    instagram: '',
    linkedin: ''
  }
}

export const telHref = `tel:+${site.whatsappNumber}`
export const mailHref = `mailto:${site.email}`

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`
