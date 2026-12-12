// As imagens ficam em src/assets/projetos/. O import faz o Vite cuidar do caminho
// (funciona em qualquer endereço de publicação, inclusive em subpastas).
import retificacaoCapa from '../assets/projetos/retificacao-capa.webp'
import retificacaoPlanta from '../assets/projetos/retificacao-planta.webp'

export const projects = [
  {
    id: 1,
    slug: 'retificacao-de-area-sao-bento-do-sul',
    title: 'Levantamento Topográfico para Retificação de Área',
    category: 'Levantamentos Topográficos',
    location: 'São Bento do Sul - SC',
    date: 'Setembro 2025',

    // cover = recorte usado no card da lista | image = planta completa (com zoom na página)
    cover: retificacaoCapa,
    image: retificacaoPlanta,
    imageAlt:
      'Planta de levantamento topográfico georreferenciado de um imóvel, com divisas, medidas dos lados, vértices e área total. Dados de clientes e da empresa omitidos.',

    summary:
      'Levantamento topográfico georreferenciado de um imóvel de 2.041,16 m² para fins de retificação de área.',
    description:
      'Levantamento topográfico georreferenciado para fins de retificação de área, com planta em escala 1/500, tabela de vértices (azimutes e distâncias) e cálculo da área total do imóvel.',

    // Números de destaque no topo da ficha técnica (o primeiro aparece maior)
    highlights: [
      { label: 'Área total', value: '2.041,16', unit: 'm²' },
      { label: 'Escala', value: '1/500' },
      { label: 'Vértices', value: '5' }
    ],

    // Linhas extras da ficha técnica
    specs: [
      { label: 'Finalidade', value: 'Retificação de área' },
      { label: 'Datum horizontal', value: 'SIRGAS 2000' },
      { label: 'Sistema de projeção', value: 'UTM (Transversa de Mercator)' },
      { label: 'Meridiano central', value: '51° W de Greenwich' },
      {
        label: 'Elementos da planta',
        value: 'Divisas e confrontações, tabela de vértices com azimutes e distâncias e cálculo da área total.',
        wide: true
      }
    ],

    observations:
      'Por sigilo, dados de clientes e confrontantes, matrícula, coordenadas, endereço e identificação da empresa foram omitidos nesta versão da planta.'

    // Campos opcionais que aparecem na ficha quando preenchidos:
    // methods: 'Ex.: levantamento com receptor GNSS RTK e estação total',
    // equipment: 'Ex.: Receptor GNSS [Marca/Modelo], Estação Total [Marca/Modelo]'
  }
  // Para adicionar outro projeto, copie o bloco acima e troque os dados.
]