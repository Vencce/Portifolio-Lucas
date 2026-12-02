// Ícones em SVG (traço, herdam a cor via currentColor).
// São strings estáticas e confiáveis, por isso o v-html no ServicesSection é seguro.
const svg = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`

export const services = [
  {
    id: 1,
    title: 'Levantamento Planialtimétrico',
    description:
      'Mapeamento preciso do relevo e dos limites do terreno para projetos arquitetônicos e de engenharia.',
    icon: svg('<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>')
  },
  {
    id: 2,
    title: 'Georreferenciamento',
    description:
      'Certificação de imóveis rurais junto ao INCRA, garantindo segurança jurídica para a propriedade.',
    icon: svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>')
  },
  {
    id: 3,
    title: 'Locação de Obras',
    description:
      'Materialização em campo das coordenadas de projeto, assegurando a execução no local exato.',
    icon: svg(
      '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>'
    )
  },
  {
    id: 4,
    title: 'Mapeamento com Drone',
    description:
      'Aerofotogrametria para geração de ortomosaicos e modelos digitais de elevação com alta resolução.',
    icon: svg(
      '<circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="m7 7 3 3m7-3-3 3M7 17l3-3m7 3-3-3"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/>'
    )
  }
]
