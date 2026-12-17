const PRODUCTS = [
  {
    id: "cafe-serra-mantiqueira",
    name: "Café Serra da Mantiqueira",
    category: "Grãos Especiais",
    tag: "Mais vendido",
    price: 48.9,
    rating: "4.9",
    featured: true,
    notes: "Chocolate amargo, caramelo tostado e castanha-do-pará.",
    description:
      "Cultivado a 1.250 metros de altitude em Carmo de Minas, este lote 100% Arábica passa por torra média artesanal semanal para preservar doçura natural e corpo aveludado.",
    specs: {
      Origem: "Carmo de Minas (MG)",
      Pontuação: "87 pontos SCA",
      Torra: "Média equilibrada",
      Peso: "250 g",
    },
    variants: ["Em Grãos", "Moído p/ Coado (V60)", "Moído p/ Espresso"],
    iconType: "bag",
    accent: "#c86d2d",
  },
  {
    id: "cafe-cerrado-frutado",
    name: "Café Cerrado Mineiro Reserva",
    category: "Grãos Especiais",
    tag: "Edição Limitada",
    price: 54.9,
    rating: "4.8",
    featured: true,
    notes: "Frutas amarelas, mel silvestre e finalização cítrica.",
    description:
      "Lote de colheita seletiva com secagem lenta em terreiro suspenso. Ideal para métodos filtrados que ressaltam acidez brilhante e aroma floral intenso.",
    specs: {
      Origem: "Patrocínio (MG)",
      Pontuação: "88.5 pontos SCA",
      Torra: "Média clara",
      Peso: "250 g",
    },
    variants: ["Em Grãos", "Moído p/ Coado (V60)", "Moído p/ Prensa"],
    iconType: "bag",
    accent: "#2c1a12",
  },
  {
    id: "cafe-espresso-intenso",
    name: "Blend Espresso Casa",
    category: "Grãos Especiais",
    tag: "Crema densa",
    price: 44.9,
    rating: "4.9",
    featured: false,
    notes: "Cacau 70%, avelã tostada e baixa acidez.",
    description:
      "Desenvolvido especialmente para máquinas de espresso, Moka italiana e bebidas com leite. Entrega crema espessa, persistente e sabor marcante.",
    specs: {
      Origem: "Sul de Minas & Mogiana",
      Pontuação: "85.5 pontos SCA",
      Torra: "Média escura",
      Peso: "250 g",
    },
    variants: ["Em Grãos", "Moído p/ Espresso", "Moído p/ Moka"],
    iconType: "bag",
    accent: "#8c4619",
  },
  {
    id: "cafe-descafeinado-suave",
    name: "Descafeinado Cana-de-Açúcar",
    category: "Grãos Especiais",
    tag: "Sem cafeína",
    price: 52.0,
    rating: "4.7",
    featured: false,
    notes: "Açúcar mascavo, amêndoas e corpo suave.",
    description:
      "Descafeinado por processo natural com acetato de etila derivado da cana-de-açúcar, mantendo as características sensoriais do café especial para qualquer hora do dia.",
    specs: {
      Origem: "Alta Mogiana (SP)",
      Pontuação: "85 pontos SCA",
      Torra: "Média",
      Peso: "250 g",
    },
    variants: ["Em Grãos", "Moído p/ Coado"],
    iconType: "bag",
    accent: "#a65b2b",
  },
  {
    id: "coador-v60-ceramica",
    name: "Coador Cerâmica V60",
    category: "Métodos de Preparo",
    tag: "Barista",
    price: 119.9,
    rating: "4.9",
    featured: true,
    notes: "Extração limpa com ranhuras em espiral que controlam o fluxo.",
    description:
      "Produzido em cerâmica térmica de alta retenção de calor para manter a temperatura estável durante toda a extração do seu café filtrado.",
    specs: {
      Material: "Cerâmica esmaltada",
      Capacidade: "1 a 4 xícaras (02)",
      Compatibilidade: "Filtros cônicos 02",
      Cor: "Creme & Caramelo",
    },
    variants: ["Tamanho 02 (Creme)", "Tamanho 02 (Expresso)"],
    iconType: "dripper",
    accent: "#c86d2d",
  },
  {
    id: "prensa-francesa-vidro",
    name: "Prensa Francesa 600ml",
    category: "Métodos de Preparo",
    tag: "Clássico",
    price: 134.9,
    rating: "4.8",
    featured: false,
    notes: "Bebida encorpada preservando óleos naturais do grão.",
    description:
      "Corpo em vidro borossilicato resistente a choques térmicos com êmbolo duplo em aço inoxidável para filtragem eficiente sem sedimentos excessivos.",
    specs: {
      Material: "Vidro borossilicato e Inox",
      Capacidade: "600 ml",
      Filtro: "Malha dupla inox",
      Garantia: "12 meses",
    },
    variants: ["600 ml", "1000 ml"],
    iconType: "press",
    accent: "#2c1a12",
  },
  {
    id: "moedor-manual-inox",
    name: "Moedor Manual Lâmina Cônica",
    category: "Acessórios",
    tag: "Precisão",
    price: 229.0,
    rating: "5.0",
    featured: true,
    notes: "24 cliques de ajuste para espresso, coado ou prensa francesa.",
    description:
      "Moa seus grãos na hora com granulometria uniforme. Estrutura em alumínio usinado e mós cônicas em aço inox endurecido para máxima durabilidade.",
    specs: {
      Material: "Alumínio e Aço Inox",
      Ajustes: "24 níveis de moagem",
      Capacidade: "30 g de grãos",
      Peso: "460 g",
    },
    variants: ["Preto Expresso", "Cobre Caramelo"],
    iconType: "grinder",
    accent: "#c86d2d",
  },
  {
    id: "chaleira-bico-ganso",
    name: "Chaleira Bico de Ganso 800ml",
    category: "Acessórios",
    tag: "Controle",
    price: 189.9,
    rating: "4.8",
    featured: false,
    notes: "Fluxo contínuo e preciso para extrações em métodos coados.",
    description:
      "Design ergonômico com termômetro integrado na tampa e bico fino alongado que oferece controle total da vazão de água sobre o pó de café.",
    specs: {
      Material: "Aço Inox 304",
      Capacidade: "800 ml",
      Termômetro: "Integrado na tampa",
      Fogões: "Gás, elétrico e indução",
    },
    variants: ["800 ml Fosca", "800 ml Cobre"],
    iconType: "kettle",
    accent: "#2c1a12",
  },
];

function getProductIllustration(type, accent = "#c86d2d") {
  if (type === "dripper") {
    return `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M32 34H108L84 86H56L32 34Z" fill="${accent}" stroke="#2c1a12" stroke-width="4" stroke-linejoin="round"/>
        <rect x="44" y="86" width="52" height="10" rx="5" fill="#2c1a12"/>
        <path d="M46 102H94L90 120H50L46 102Z" fill="#faf6f0" stroke="#2c1a12" stroke-width="4"/>
        <path d="M52 44L64 76M70 44V76M88 44L76 76" stroke="#faf6f0" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
  }
  if (type === "press") {
    return `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="42" y="34" width="56" height="82" rx="10" fill="#faf6f0" stroke="#2c1a12" stroke-width="4"/>
        <rect x="46" y="72" width="48" height="40" rx="6" fill="${accent}" opacity="0.88"/>
        <line x1="70" y1="18" x2="70" y2="74" stroke="#2c1a12" stroke-width="4" stroke-linecap="round"/>
        <circle cx="70" cy="18" r="7" fill="${accent}" stroke="#2c1a12" stroke-width="3"/>
        <path d="M98 48H110C114 48 117 51 117 55V86C117 90 114 93 110 93H98" stroke="#2c1a12" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
  }
  if (type === "grinder") {
    return `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="48" y="38" width="44" height="82" rx="10" fill="#2c1a12"/>
        <rect x="48" y="64" width="44" height="22" fill="${accent}"/>
        <path d="M70 38V24H102" stroke="#2c1a12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="106" cy="24" r="7" fill="${accent}" stroke="#2c1a12" stroke-width="3"/>
      </svg>`;
  }
  if (type === "kettle") {
    return `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M44 54H96L104 114H36L44 54Z" fill="#2c1a12"/>
        <path d="M52 44H88L94 54H46L52 44Z" fill="${accent}"/>
        <circle cx="70" cy="37" r="6" fill="#2c1a12"/>
        <path d="M38 96C22 92 20 68 28 46" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
        <path d="M98 62H112C117 62 120 66 120 71V96C120 101 116 104 111 104H102" stroke="#2c1a12" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="36" y="24" width="68" height="94" rx="14" fill="${accent}" stroke="#2c1a12" stroke-width="4"/>
      <path d="M36 42H104" stroke="#2c1a12" stroke-width="4"/>
      <rect x="48" y="54" width="44" height="44" rx="8" fill="#faf6f0"/>
      <circle cx="70" cy="76" r="11" fill="#2c1a12"/>
      <path d="M66 68C70 72 70 80 74 84" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
}
