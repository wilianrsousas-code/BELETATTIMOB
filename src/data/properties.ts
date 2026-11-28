import type { Property, PropertyFilterState } from '../types/realEstate';

/**
 * Repositório desacoplado de empreendimentos da BELETTATI.
 *
 * Contém os empreendimentos reais em comercialização pela BELETTATI na região de
 * Jundiaí, Franco da Rocha e São Paulo, acompanhados de modelos demonstrativos
 * claramente identificados que ilustram a expansão contínua da plataforma.
 */

export const PROPERTIES_CATALOG: Property[] = [
  // ===========================================================================
  // EMPREENDIMENTOS REAIS EM COMERCIALIZAÇÃO — BELETTATI
  // ===========================================================================
  {
    id: 'real-conceito-viver-jundiai',
    slug: 'conceito-viver-jundiai',
    referenceCode: 'BLT-JND01',
    isDemonstrative: false,
    featured: true,
    opportunityCategory: 'Lançamentos',
    name: 'Conceito Viver Jundiaí — Vale do Bosque',
    subtitle:
      'Apartamentos de 1, 2 e 3 dormitórios com varanda em todas as plantas, cercados de natureza no Bairro do Castanho',
    developer: 'Conceito Viver',
    location: {
      region: 'Jundiaí — SP',
      addressLine: 'Bairro do Castanho (próximo a Santa Gertrudes) · Jundiaí — SP',
      neighborhoodContext:
        'Região arborizada com contato direto com a natureza e acesso facilitado aos principais corredores viários de Jundiaí.',
      cityState: 'Jundiaí — SP',
      proximityPoints: [
        'Localizado no Bairro do Castanho, próximo à região de Santa Gertrudes',
        'Acesso facilitado às rodovias Anhanguera e Bandeirantes',
        'Entorno planejado com contato próximo a áreas verdes e tranquilidade',
        'Conectividade rápida ao centro de Jundiaí, comércio e serviços essenciais',
      ],
    },
    officialReferenceUrl: 'https://conceitoviver.com.br/empreendimentos/empreendimento-jundiai/',
    instagramReelUrl: 'https://www.instagram.com/reel/Df7AgxzM3OG/',
    projectFacts: [
      { label: 'Área do terreno', value: '+8.000 m²' },
      { label: 'Estrutura', value: '2 torres · 14 pavimentos' },
      { label: 'Unidades e garagem', value: '370 unidades · 370 vagas' },
      { label: 'Área de lazer', value: '696,36 m²' },
    ],
    propertyType: 'Apartamento',
    stage: 'Lançamento',
    availabilityLabel: 'Em comercialização · consultar unidades disponíveis',
    areaRangeLabel: '40 a 54 m²',
    typologySummary: '1, 2 e 3 dormitórios · todos com varanda',
    commercialConditions: {
      summary:
        'Condições comerciais e enquadramento no programa Minha Casa, Minha Vida sob consulta com consultor BELETTATI.',
      paymentModalities: [
        'Possibilidade de enquadramento no programa Minha Casa, Minha Vida conforme perfil e análise de crédito',
        'Fluxo parcelado durante o período de obras diretamente conforme tabela vigente da incorporadora',
        'Possibilidade de utilização de FGTS conforme regras vigentes de financiamento habitacional',
      ],
      disclaimer:
        'Valores, tabela vigente, disponibilidade de unidades e cronograma oficial da incorporadora Conceito Viver são confirmados no atendimento com um consultor BELETTATI.',
    },
    shortDescription:
      'Projeto da Conceito Viver em Jundiaí em terreno com mais de 8.000 m², 2 torres, 370 unidades (40 a 54 m² com varanda) e 696,36 m² de lazer.',
    commercialPresentation:
      'O Vale do Bosque, empreendimento da Conceito Viver em Jundiaí (Bairro do Castanho), é implantado em um terreno com mais de 8.000 m², composto por 2 torres de 14 pavimentos, 370 unidades e 370 vagas. O projeto reúne apartamentos de 1, 2 e 3 dormitórios — todos com varanda — e 696,36 m² dedicados ao lazer em contato direto com áreas verdes.',
    characteristics: [
      'Varanda',
      'Área de lazer completa',
      'Academia',
      'Quadra de beach tennis',
      'Espaço gourmet',
      'Segurança 24h',
    ],
    differentials: [
      {
        title: 'Terreno amplo com mais de 8.000 m²',
        description:
          'Implantação planejada em 2 torres de 14 pavimentos com 370 unidades e 370 vagas (1 vaga por unidade), cercada por áreas verdes em Jundiaí.',
      },
      {
        title: '696,36 m² dedicados ao lazer',
        description:
          'Infraestrutura completa com piscinas com deck, academia, quadra recreativa, quadra de beach tennis, salão de festas e espaço gourmet.',
      },
      {
        title: 'Varanda em todas as tipologias',
        description:
          'Opções de 1, 2 e 3 dormitórios (de 40 a 54 m²) projetadas com varanda para maior iluminação, ventilação e conforto.',
      },
      {
        title: 'Localização no Bairro do Castanho em Jundiaí',
        description:
          'Próximo à região de Santa Gertrudes, com fácil acesso às rodovias Anhanguera e Bandeirantes e simulação de financiamento consultiva pela BELETTATI.',
      },
    ],
    coverImage: '/src/assets/images/conceito-viver-jundiai/vale-do-bosque-reel-capa.jpg',
    coverAlt:
      'Fachada oficial do empreendimento Vale do Bosque Jundiaí — Conceito Viver',
    coverPosition: 'object-[50%_38%]',
    gallery: [
      {
        src: '/src/assets/images/conceito-viver-jundiai/vale-do-bosque-reel-capa.jpg',
        alt: 'Perspectiva oficial da fachada e portaria do Vale do Bosque Jundiaí — Conceito Viver',
        caption: 'Fachada e portaria oficial do Vale do Bosque Jundiaí — Conceito Viver',
        category: 'Fachada',
        fit: 'contain',
      },
      {
        src: '/src/assets/images/conceito-viver-jundiai/fachada-oficial-1920.jpg',
        alt: 'Vista aérea oficial do terreno e áreas verdes preservadas do empreendimento Conceito Viver em Jundiaí',
        caption: 'Vista aérea oficial da região e entorno verde — Site oficial Conceito Viver',
        category: 'Implantação',
      },
    ],
    floorPlans: [
      {
        id: 'cvj-p1',
        label: '1 e 2 Dormitórios · a partir de 40 m²',
        privateAreaLabel: '40 m² (referência)',
        typology: '1 ou 2 dormitórios com varanda',
        suitesLabel: 'Banheiro social completo',
        parkingLabel: 'Consultar vaga conforme unidade',
        layoutKind: 'apartment-compact',
        highlights: [
          'Varanda integrada à sala de estar e jantar',
          'Layout funcional pensado para aproveitamento eficiente dos ambientes',
          'Ideal para primeiro imóvel ou composição patrimonial em Jundiaí',
        ],
      },
      {
        id: 'cvj-p2',
        label: '2 e 3 Dormitórios · até 54 m²',
        privateAreaLabel: 'Até 54 m² (referência)',
        typology: '2 ou 3 dormitórios com varanda',
        suitesLabel: 'Opções de planta para famílias',
        parkingLabel: 'Consultar vaga conforme unidade',
        layoutKind: 'apartment-large',
        highlights: [
          'Varanda presente em todas as plantas do empreendimento',
          'Espaço adequado para rotina familiar ou home office',
          'Consulte o caderno oficial de plantas com um consultor BELETTATI',
        ],
      },
    ],
    seo: {
      title: 'Conceito Viver Jundiaí (Vale do Bosque) | BELETTATI',
      description:
        'Apartamentos de 1, 2 e 3 dormitórios (40 a 54 m²) com varanda no Bairro do Castanho, Jundiaí — SP. Piscinas, academia e beach tennis. Atendimento BELETTATI.',
    },
  },
  {
    id: 'real-eco-vic-horizonte',
    slug: 'eco-vic-horizonte',
    referenceCode: 'BLT-FRC01',
    isDemonstrative: false,
    featured: true,
    opportunityCategory: 'Lançamentos',
    name: 'Eco Vic Horizonte',
    subtitle:
      'Condomínio fechado da VIC Engenharia em Franco da Rocha com 2 dormitórios, varanda ou garden e lazer entregue decorado e mobiliado',
    developer: 'VIC Engenharia',
    location: {
      region: 'Franco da Rocha — SP',
      addressLine: 'Av. Prefeito Ângelo Celeguim · Vila Santista · Franco da Rocha — SP',
      neighborhoodContext:
        'Cercado por áreas verdes e próximo ao centro de Franco da Rocha, com acesso prático à estação da CPTM, terminal de ônibus e Shopping Franco da Rocha.',
      cityState: 'Franco da Rocha — SP',
      proximityPoints: [
        'Endereço na Av. Prefeito Ângelo Celeguim, bairro Vila Santista',
        'Próximo à estação de trem (CPTM) e ao terminal de ônibus de Franco da Rocha',
        'A poucos minutos do centro comercial e do Shopping Franco da Rocha',
        'Entorno cercado por áreas verdes com mobilidade direta para São Paulo e região',
      ],
    },
    officialReferenceUrl: 'https://vicengenharia.com.br/empreendimentos/eco-vic-horizonte/',
    propertyType: 'Condomínio Clube',
    stage: 'Lançamento',
    availabilityLabel: 'Em comercialização · consultar unidades disponíveis',
    areaRangeLabel: '37 a 42 m² (+ opções garden)',
    typologySummary: '2 dormitórios · opções com varanda ou quintal garden',
    commercialConditions: {
      summary:
        'Tabela vigente, simulação de financiamento e condições do Minha Casa, Minha Vida sob consulta com a BELETTATI.',
      paymentModalities: [
        'Condições de financiamento compatíveis com o programa Minha Casa, Minha Vida conforme análise de crédito',
        'Possibilidade de uso de FGTS e composição de renda familiar',
        'Fluxo facilitado de entrada durante o período de obra conforme tabela vigente da VIC Engenharia',
      ],
      disclaimer:
        'Valores, disponibilidade de unidades (varanda ou garden) e memorial descritivo oficial da VIC Engenharia são confirmados durante o atendimento com a equipe BELETTATI.',
    },
    shortDescription:
      'Condomínio fechado da VIC Engenharia na Vila Santista (Franco da Rocha), com 2 dormitórios (varanda ou garden), biometria e lazer entregue decorado e mobiliado.',
    commercialPresentation:
      'O Eco Vic Horizonte, da VIC Engenharia, une localização estratégica na Vila Santista — próximo à CPTM, ao centro e ao Shopping Franco da Rocha — a um projeto completo de lazer e sustentabilidade. As áreas comuns são entregues decoradas e mobiliadas, com piscina, espaço fitness, espaço gourmet, pet place, pista de caminhada e portaria com controle por biometria.',
    characteristics: [
      'Área de lazer completa',
      'Varanda',
      'Segurança 24h',
      'Sustentabilidade',
      'Pet place',
      'Espaço gourmet',
      'Academia',
    ],
    differentials: [
      {
        title: 'Lazer completo entregue decorado e mobiliado',
        description:
          'Piscina, salão de festas, espaço gourmet, espaço fitness, playground, salão de jogos, bicicletário, pet place, espaço zen, redário, espaço piquenique, pista de caminhada e preparação para mercadinho.',
      },
      {
        title: 'Portaria com monitoramento e biometria',
        description:
          'Condomínio fechado com controle de acesso biométrico e sistema de monitoramento para mais tranquilidade no dia a dia.',
      },
      {
        title: 'Sustentabilidade e economia condominial',
        description:
          'Iluminação em LED nas áreas comuns, sensores de presença no hall das torres, gás canalizado, previsão de medição individualizada de água e bacia sanitária com duplo acionamento.',
      },
      {
        title: 'Acabamento prático e conectado',
        description:
          'Apartamentos de 2 dormitórios com tomada USB na sala, janelas com veneziana nos quartos, banheiro revestido até o teto na área do box e opções com varanda ou quintal privativo garden.',
      },
    ],
    coverImage: '/src/assets/images/eco-vic-horizonte/piscina.webp',
    coverAlt:
      'Perspectiva oficial da piscina e torres do Eco Vic Horizonte em Franco da Rocha — VIC Engenharia',
    gallery: [
      {
        src: '/src/assets/images/eco-vic-horizonte/piscina.webp',
        alt: 'Piscina com deck e vista das torres do Eco Vic Horizonte',
        caption: 'Piscina e vista das torres — Perspectiva oficial VIC Engenharia',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/lazer-geral.webp',
        alt: 'Perspectiva aérea da área de lazer completa do Eco Vic Horizonte',
        caption: 'Implantação das áreas de lazer (piscina, salão de festas, gourmet, jogos e playground)',
        category: 'Implantação',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/fachada-diurna.webp',
        alt: 'Fachada diurna oficial das torres do Eco Vic Horizonte',
        caption: 'Fachada diurna — Perspectiva oficial VIC Engenharia',
        category: 'Fachada',
        fit: 'contain',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/fachada-noturna.webp',
        alt: 'Fachada noturna iluminada do Eco Vic Horizonte',
        caption: 'Fachada noturna — Perspectiva oficial VIC Engenharia',
        category: 'Fachada',
        fit: 'contain',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/portaria.webp',
        alt: 'Portaria controlada do Eco Vic Horizonte com acesso por biometria',
        caption: 'Portaria com monitoramento e controle de acesso por biometria',
        category: 'Fachada',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/espaco-gourmet.webp',
        alt: 'Espaço gourmet entregue equipado e mobiliado no Eco Vic Horizonte',
        caption: 'Espaço Gourmet entregue equipado e decorado',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/salao-de-festas.webp',
        alt: 'Salão de festas decorado e mobiliado do Eco Vic Horizonte',
        caption: 'Salão de Festas entregue decorado e mobiliado',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/espaco-fitness.webp',
        alt: 'Espaço fitness equipado no Eco Vic Horizonte',
        caption: 'Espaço Fitness equipado para a rotina de treinos',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/salao-de-jogos.webp',
        alt: 'Salão de jogos equipado do Eco Vic Horizonte',
        caption: 'Salão de Jogos',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/playground.webp',
        alt: 'Playground infantil do Eco Vic Horizonte',
        caption: 'Playground',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/pet-place.webp',
        alt: 'Pet place exclusivo para animais de estimação no Eco Vic Horizonte',
        caption: 'Pet Place',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/redario.webp',
        alt: 'Redário e área verde de descanso no Eco Vic Horizonte',
        caption: 'Redário e área de convivência ao ar livre',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/mercadinho.webp',
        alt: 'Espaço preparado para mercadinho autônomo no Eco Vic Horizonte',
        caption: 'Espaço com preparação para mercadinho',
        category: 'Lazer',
      },
      {
        src: '/src/assets/images/eco-vic-horizonte/bicicletario.webp',
        alt: 'Bicicletário do condomínio Eco Vic Horizonte',
        caption: 'Bicicletário',
        category: 'Lazer',
      },
    ],
    floorPlans: [
      {
        id: 'evh-p1',
        label: 'Planta Tipo · Torres 01 a 04 (Final 01)',
        privateAreaLabel: '2 dorms. · 37 a 42 m²',
        typology: '2 dormitórios com varanda · 1 banheiro',
        suitesLabel: 'Banheiro revestido até o teto no box',
        parkingLabel: 'Consultar vaga conforme unidade',
        layoutKind: 'apartment-compact',
        imageSrc: '/src/assets/images/eco-vic-horizonte/planta-tipo-final-1.webp',
        imageAlt: 'Planta oficial Tipo — Torres 01 a 04 Final 01 do Eco Vic Horizonte',
        highlights: [
          'Sala equipada com tomada USB e integração à cozinha e varanda',
          'Janelas dos quartos em veneziana e bacia com duplo acionamento',
          'Piso em cerâmica nas áreas molhadas e cimentado nas áreas secas',
        ],
      },
      {
        id: 'evh-p2',
        label: 'Planta Térreo / Garden · Torres 01 a 04',
        privateAreaLabel: '2 dorms. + área privativa',
        typology: '2 dormitórios térreo com quintal privativo (Garden)',
        suitesLabel: '1 banheiro completo',
        parkingLabel: 'Consultar vaga conforme unidade',
        layoutKind: 'apartment-compact',
        imageSrc: '/src/assets/images/eco-vic-horizonte/planta-terreo-final-1.webp',
        imageAlt: 'Planta oficial Térreo Garden — Torres 01 a 04 Final 01 do Eco Vic Horizonte',
        highlights: [
          'Área externa privativa garden ideal para lazer familiar ou pets',
          'Infraestrutura de gás canalizado e previsão de medição individual de água',
          'Consulte as opções de finais disponíveis com a equipe BELETTATI',
        ],
      },
      {
        id: 'evh-p3',
        label: 'Planta PCD · Torres 01 e 02',
        privateAreaLabel: '2 dorms. · acessibilidade',
        typology: '2 dormitórios adaptável PCD com varanda',
        suitesLabel: 'Banheiro com dimensões acessíveis',
        parkingLabel: 'Consultar vaga conforme unidade',
        layoutKind: 'apartment-compact',
        imageSrc: '/src/assets/images/eco-vic-horizonte/planta-pcd-final-1.webp',
        imageAlt: 'Planta oficial PCD — Torres 01 e 02 Final 01 do Eco Vic Horizonte',
        highlights: [
          'Circulação planejada com raios de giro e acessibilidade ampliada',
          'Integração funcional entre sala, jantar, cozinha e varanda',
          'Disponibilidade sujeita à tabela vigente da VIC Engenharia',
        ],
      },
    ],
    seo: {
      title: 'Eco Vic Horizonte — Franco da Rocha (VIC Engenharia) | BELETTATI',
      description:
        'Apartamentos de 2 dormitórios (varanda ou garden) na Vila Santista, Franco da Rocha — SP. Lazer decorado, piscina, pet place e biometria. Atendimento BELETTATI.',
    },
  },

  // ===========================================================================
  // MODELOS DEMONSTRATIVOS — ESTRUTURA EXPANSÍVEL PARA NOVAS CONSTRUTORAS
  // ===========================================================================
  {
    id: 'demo-01',
    slug: 'edificio-modelo-01-alto-padrao',
    referenceCode: 'BLT-M01',
    isDemonstrative: true,
    featured: false,
    opportunityCategory: 'Alto padrão',
    name: 'Edifício Modelo — Alto Padrão (Demonstrativo)',
    subtitle: 'Modelo demonstrativo de estrutura para torres residenciais em São Paulo e região',
    developer: 'Construtora parceira (cadastro demonstrativo)',
    location: {
      region: 'São Paulo — SP',
      neighborhoodContext: 'Exemplo demonstrativo para bairros consolidados da capital paulista',
      cityState: 'São Paulo — SP · Modelo',
      proximityPoints: [
        'Estrutura preparada para cadastro de empreendimentos na capital paulista',
        'Campos prontos para proximidade de metrô, parques e serviços',
        'Suporte a múltiplas plantas, galerias e diferenciais',
      ],
    },
    propertyType: 'Apartamento',
    stage: 'Lançamento',
    availabilityLabel: 'Modelo demonstrativo — pronto para cadastro real',
    areaRangeLabel: '118 a 164 m² (exemplo)',
    typologySummary: '3 ou 4 dormitórios (exemplo)',
    commercialConditions: {
      summary: 'Espaço reservado para tabela vigente e condições oficiais de futuros produtos.',
      paymentModalities: [
        'Fluxo parcelado durante o período de obras',
        'Financiamento bancário após expedição do Habite-se',
      ],
      disclaimer:
        'Registro demonstrativo. Valores, disponibilidade de unidades e condições comerciais reais são inseridos na publicação de cada novo empreendimento parceiro.',
    },
    shortDescription:
      'Modelo demonstrativo voltado a projetos verticais de padrão elevado em São Paulo, pronto para receber dados reais de construtoras parceiras.',
    commercialPresentation:
      'Este modelo demonstra a flexibilidade da plataforma BELETTATI para incluir novos lançamentos em São Paulo, Jundiaí ou Franco da Rocha sem necessidade de reconstruir o site.',
    characteristics: [
      'Varanda',
      'Área de lazer completa',
      'Segurança 24h',
      'Sustentabilidade',
      'Coworking',
    ],
    differentials: [
      {
        title: 'Arquitetura contemporânea e plantas flexíveis',
        description:
          'Estrutura pronta para destacar diferenciais construtivos de empreendimentos de médio e alto padrão.',
      },
      {
        title: 'Curadoria consultiva BELETTATI',
        description:
          'Atendimento acompanhado de análise comparativa de localização, planta e condições comerciais.',
      },
    ],
    coverImage: '/src/assets/images/prop_horizonte_facade_1795105629189.jpg',
    coverAlt: 'Fachada arquitetônica demonstrativa de torre residencial contemporânea',
    gallery: [
      {
        src: '/src/assets/images/prop_horizonte_facade_1795105629189.jpg',
        alt: 'Fachada contemporânea demonstrativa',
        caption: 'Perspectiva demonstrativa de fachada',
        category: 'Fachada',
      },
      {
        src: '/src/assets/images/prop_urbano_living_1795105628631.jpg',
        alt: 'Sala integrada demonstrativa',
        caption: 'Ambiente demonstrativo de estar integrado',
        category: 'Interiores',
      },
    ],
    floorPlans: [
      {
        id: 'm01-p1',
        label: 'Planta Demonstrativa — 118 m² (Exemplo)',
        privateAreaLabel: '118 m²',
        typology: '3 dormitórios (exemplo)',
        suitesLabel: '2 suítes + lavabo',
        parkingLabel: '2 vagas (exemplo)',
        layoutKind: 'apartment-large',
        highlights: [
          'Living integrado à varanda gourmet (estrutura demonstrativa)',
          'Área íntima com circulação privativa',
        ],
      },
    ],
    seo: {
      title: 'Edifício Modelo — Alto Padrão (Demonstrativo) | BELETTATI',
      description:
        'Estrutura demonstrativa de empreendimento vertical na plataforma BELETTATI para a região de São Paulo.',
    },
  },
  {
    id: 'demo-03',
    slug: 'condominio-modelo-03-casas',
    referenceCode: 'BLT-M02',
    isDemonstrative: true,
    featured: false,
    opportunityCategory: 'Alto padrão',
    name: 'Condomínio Modelo — Casas (Demonstrativo)',
    subtitle: 'Modelo demonstrativo para residências horizontais na região de Jundiaí e entorno',
    developer: 'Incorporadora parceira (cadastro demonstrativo)',
    location: {
      region: 'Jundiaí — SP',
      neighborhoodContext: 'Exemplo demonstrativo para condomínios horizontais na região de Jundiaí',
      cityState: 'Jundiaí — SP · Modelo',
      proximityPoints: [
        'Modelo estrutural para casas em condomínio fechado na região de Jundiaí',
        'Acesso planejado às rodovias Anhanguera e Bandeirantes',
      ],
    },
    propertyType: 'Casa em Condomínio',
    stage: 'Em construção',
    availabilityLabel: 'Modelo demonstrativo — pronto para cadastro real',
    areaRangeLabel: '185 a 240 m² (exemplo)',
    typologySummary: '3 ou 4 suítes · quintal privativo (exemplo)',
    commercialConditions: {
      summary: 'Condições sob consulta para futuros empreendimentos horizontais cadastrados.',
      paymentModalities: [
        'Fluxo de obra e financiamento bancário na entrega das chaves',
      ],
      disclaimer:
        'Projeto demonstrativo. Dados reais são preenchidos ao cadastrar novos condomínios parceiros.',
    },
    shortDescription:
      'Referência demonstrativa para residências horizontais em condomínio fechado na região de Jundiaí.',
    commercialPresentation:
      'Desenvolvido para ilustrar a categoria de casas em condomínio fechado na vitrine da BELETTATI.',
    characteristics: [
      'Segurança 24h',
      'Área de lazer completa',
      'Sustentabilidade',
      'Pet place',
    ],
    differentials: [
      {
        title: 'Privacidade com segurança perimetral',
        description:
          'Estrutura pronta para apresentar condomínios horizontais e sobrados contemporâneos.',
      },
    ],
    coverImage: '/src/assets/images/prop_reserva_casas_1795105628572.jpg',
    coverAlt: 'Casa contemporânea demonstrativa em condomínio fechado',
    gallery: [
      {
        src: '/src/assets/images/prop_reserva_casas_1795105628572.jpg',
        alt: 'Fachada demonstrativa de casa contemporânea',
        caption: 'Residência horizontal (demonstrativo)',
        category: 'Fachada',
      },
    ],
    floorPlans: [
      {
        id: 'm03-p1',
        label: 'Residência Demonstrativa — 185 m² (Exemplo)',
        privateAreaLabel: '185 m²',
        typology: 'Sobrado 3 suítes (exemplo)',
        suitesLabel: '3 suítes + lavabo',
        parkingLabel: '2 vagas cobertas',
        layoutKind: 'house-contemporary',
        highlights: [
          'Pavimento térreo integrado ao quintal (estrutura demonstrativa)',
        ],
      },
    ],
    seo: {
      title: 'Condomínio Modelo — Casas (Demonstrativo) | BELETTATI',
      description:
        'Modelo demonstrativo de casas em condomínio na plataforma BELETTATI.',
    },
  },
  {
    id: 'demo-04',
    slug: 'bairro-planejado-modelo-04-lotes',
    referenceCode: 'BLT-M03',
    isDemonstrative: true,
    featured: false,
    opportunityCategory: 'Terrenos e lotes',
    name: 'Loteamento Modelo — Terrenos (Demonstrativo)',
    subtitle: 'Modelo demonstrativo para loteamentos planejados na região de Jundiaí e Franco da Rocha',
    developer: 'Urbanizadora parceira (cadastro demonstrativo)',
    location: {
      region: 'Franco da Rocha — SP',
      neighborhoodContext: 'Exemplo demonstrativo para loteamentos residenciais planejados',
      cityState: 'Franco da Rocha — SP · Modelo',
      proximityPoints: [
        'Estrutura preparada para divulgação de lotes residenciais e bairros planejados',
      ],
    },
    propertyType: 'Loteamento Planejado',
    stage: 'Breve lançamento',
    availabilityLabel: 'Modelo demonstrativo — pronto para cadastro real',
    areaRangeLabel: '150 a 360 m² (exemplo)',
    typologySummary: 'Lotes residenciais (exemplo)',
    commercialConditions: {
      summary: 'Parcelamento direto com urbanizadora sob consulta em projetos reais.',
      paymentModalities: ['Parcelamento direto com a loteadora conforme tabela vigente'],
      disclaimer:
        'Exemplo demonstrativo de urbanismo. Registro e valores oficiais serão exibidos nos projetos reais.',
    },
    shortDescription:
      'Modelo demonstrativo para loteamentos planejados e terrenos residenciais na região de atuação da BELETTATI.',
    commercialPresentation:
      'Estrutura pronta para cadastrar loteamentos fechados ou abertos com dados de metragem, implantação e infraestrutura.',
    characteristics: ['Segurança 24h', 'Área de lazer completa', 'Sustentabilidade'],
    differentials: [
      {
        title: 'Consultoria de escolha de lote',
        description:
          'Apoio técnico na avaliação de insolação, topografia e localização dentro do empreendimento.',
      },
    ],
    coverImage: '/src/assets/images/prop_parque_lotes_1795105628391.jpg',
    coverAlt: 'Vista aérea demonstrativa de loteamento planejado',
    gallery: [
      {
        src: '/src/assets/images/prop_parque_lotes_1795105628391.jpg',
        alt: 'Implantação aérea demonstrativa de loteamento planejado',
        caption: 'Implantação demonstrativa de loteamento',
        category: 'Implantação',
      },
    ],
    floorPlans: [
      {
        id: 'm04-p1',
        label: 'Lote Demonstrativo — 250 m² (Exemplo)',
        privateAreaLabel: '250 m²',
        typology: 'Lote unifamiliar (exemplo)',
        suitesLabel: 'Projeto construtivo livre conforme diretrizes',
        parkingLabel: 'Recuos conforme regulamento',
        layoutKind: 'land-lot',
        highlights: ['Estrutura pronta para medidas reais de frente e profundidade'],
      },
    ],
    seo: {
      title: 'Loteamento Modelo — Terrenos (Demonstrativo) | BELETTATI',
      description:
        'Modelo demonstrativo de lotes residenciais na plataforma BELETTATI.',
    },
  },
];

export function getAllProperties(): Property[] {
  return PROPERTIES_CATALOG;
}

export function getRealProperties(): Property[] {
  return PROPERTIES_CATALOG.filter((item) => !item.isDemonstrative);
}

export function getDemonstrativeProperties(): Property[] {
  return PROPERTIES_CATALOG.filter((item) => item.isDemonstrative);
}

export function getFeaturedProperties(): Property[] {
  return PROPERTIES_CATALOG.filter((item) => item.featured);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES_CATALOG.find((item) => item.slug === slug);
}

export function getRelatedProperties(currentId: string, limit = 3): Property[] {
  // Prioriza empreendimentos reais entre os relacionados
  const others = PROPERTIES_CATALOG.filter((item) => item.id !== currentId);
  const sorted = [...others].sort((a, b) => Number(a.isDemonstrative) - Number(b.isDemonstrative));
  return sorted.slice(0, limit);
}

export function getFilterOptions() {
  const regions = Array.from(new Set(PROPERTIES_CATALOG.map((p) => p.location.region)));
  const propertyTypes = Array.from(new Set(PROPERTIES_CATALOG.map((p) => p.propertyType)));
  const stages = Array.from(new Set(PROPERTIES_CATALOG.map((p) => p.stage)));
  const characteristics = Array.from(
    new Set(PROPERTIES_CATALOG.flatMap((p) => p.characteristics))
  ).sort((a, b) => a.localeCompare(b, 'pt-BR'));

  return { regions, propertyTypes, stages, characteristics };
}

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function filterProperties(
  properties: Property[],
  filters: PropertyFilterState
): Property[] {
  const query = normalizeSearchText(filters.search.trim());

  return properties.filter((property) => {
    if (query) {
      const searchable = normalizeSearchText(
        [
          property.name,
          property.subtitle,
          property.developer,
          property.location.region,
          property.location.addressLine ?? '',
          property.location.neighborhoodContext,
          property.propertyType,
          property.stage,
          property.typologySummary,
          ...property.characteristics,
        ].join(' ')
      );

      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (filters.region && property.location.region !== filters.region) {
      return false;
    }

    if (filters.propertyType && property.propertyType !== filters.propertyType) {
      return false;
    }

    if (filters.stage && property.stage !== filters.stage) {
      return false;
    }

    if (
      filters.characteristic &&
      !property.characteristics.includes(filters.characteristic)
    ) {
      return false;
    }

    return true;
  });
}
