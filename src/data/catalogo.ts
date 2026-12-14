export type Produto = {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  precoCentavos: number;
  unidade: string;
  estoque: string;
  imagem?: string;
};

export const CATEGORIAS = ["Rações", "Pet", "Insumos"] as const;

/**
 * Catálogo fictício no perfil de agropecuárias reais da região mapeadas na
 * pesquisa (Agro Mais — Lucélia, rações/medicamentos/acessórios/higiene e
 * linhas premium citadas em posts; Agro Tupi — Tupi Paulista, wa.me público;
 * Agro Piccinini — Junqueirópolis, categorias por animal/campo): nomes,
 * preços e estoque são de referência para a demonstração, não de nenhuma
 * loja real. O preço atual por item da loja real não foi publicado, por isso
 * nenhum preço aqui alega ser o preço vigente dela.
 */
export const PRODUTOS: Produto[] = [
  {
    id: "racao-caes-adultos",
    nome: "Ração cães adultos carne 15 kg",
    categoria: "Rações",
    descricao: "Alimento completo para cães adultos, sabor carne. Linhas premium sob consulta.",
    imagem: "/images/dog1.webp",
    precoCentavos: 13990,
    unidade: "saco 15 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-gatos-castrados",
    nome: "Ração gatos castrados 10,5 kg",
    categoria: "Rações",
    descricao: "Controle de peso e saúde urinária para gatos castrados. Linha premium sob consulta.",
    precoCentavos: 11280,
    unidade: "saco 10,5 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-frango-crescimento",
    nome: "Ração crescimento para frangos 25 kg",
    categoria: "Rações",
    descricao: "Energia e proteína para fase de crescimento, saco lacrado.",
    precoCentavos: 9290,
    unidade: "saco 25 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-lactacao-vacas",
    nome: "Ração lactação para vacas 40 kg",
    categoria: "Rações",
    descricao: "Para vacas em lactação, com minerais balanceados.",
    precoCentavos: 11850,
    unidade: "saco 40 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-suinos-engorda",
    nome: "Ração suínos engorda 25 kg",
    categoria: "Rações",
    descricao: "Terminação com conversão eficiente, saco lacrado.",
    precoCentavos: 8430,
    unidade: "saco 25 kg",
    estoque: "Em estoque",
  },
  {
    id: "mistura-passaros",
    nome: "Mistura para pássaros 5 kg",
    categoria: "Rações",
    descricao: "Sementes selecionadas para pássaros de gaiola e viveiro.",
    precoCentavos: 3490,
    unidade: "saco 5 kg",
    estoque: "Em estoque",
  },
  {
    id: "sache-caes",
    nome: "Sachê úmido para cães 100 g",
    categoria: "Pet",
    descricao: "Alimento úmido complementar, vendido por unidade. Confirme disponibilidade e preço ao pedir.",
    imagem: "/images/dog2.webp",
    precoCentavos: 249,
    unidade: "unidade",
    estoque: "Em estoque",
  },
  {
    id: "caminha-pet",
    nome: "Caminha pet nº 3",
    categoria: "Pet",
    descricao: "Cama lavável para cães de porte médio. Acessório pet para casa e descanso.",
    imagem: "/images/dog3.webp",
    precoCentavos: 8990,
    unidade: "unidade",
    estoque: "Em estoque",
  },
  {
    id: "antipulgas-caes",
    nome: "Antipulgas para cães (pipeta)",
    categoria: "Pet",
    descricao: "Proteção mensal contra pulgas. Medicamento veterinário — consulte porte, peso e orientação ao pedir.",
    imagem: "/images/dog4.webp",
    precoCentavos: 4590,
    unidade: "unidade",
    estoque: "Em estoque",
  },
  {
    id: "sal-mineral",
    nome: "Sal mineral bovinos 25 kg",
    categoria: "Insumos",
    descricao: "Suplementação mineral de rotina para o cocho.",
    precoCentavos: 3890,
    unidade: "saco 25 kg",
    estoque: "Em estoque",
  },
  {
    id: "nucleo-mineral-bovinos",
    nome: "Núcleo mineral para bovinos 30 kg",
    categoria: "Insumos",
    descricao: "Mistura mineral para correção da dieta do rebanho.",
    precoCentavos: 7640,
    unidade: "saco 30 kg",
    estoque: "Últimas unidades",
  },
  {
    id: "adubo-organico",
    nome: "Adubo orgânico composto 20 kg",
    categoria: "Insumos",
    descricao: "Para horta, pomar e jardim. Consulte disponibilidade de entrega.",
    precoCentavos: 4290,
    unidade: "saco 20 kg",
    estoque: "Em estoque",
  },
  {
    id: "substrato-mudas",
    nome: "Substrato para mudas 5 kg",
    categoria: "Insumos",
    descricao: "Para mudas e jardinagem em vasos e canteiros.",
    precoCentavos: 1990,
    unidade: "saco 5 kg",
    estoque: "Em estoque",
  },
  {
    id: "milho-selecionado",
    nome: "Milho selecionado para ração — saca 20 kg",
    categoria: "Insumos",
    descricao: "Grãos limpos e secos para moagem na propriedade.",
    imagem: "/images/milho.jpg",
    precoCentavos: 5490,
    unidade: "saca 20 kg",
    estoque: "Sob encomenda",
  },
  {
    id: "tela-alambrado",
    nome: "Tela alambrado galvanizada — rolo 20 m",
    categoria: "Insumos",
    descricao: "Para cercas, viveiros e proteção de hortas.",
    precoCentavos: 18900,
    unidade: "rolo 20 m",
    estoque: "Em estoque",
  },
  {
    id: "bota-pvc",
    nome: "Bota PVC cano longo",
    categoria: "Insumos",
    descricao: "Proteção para trabalho no campo e na chuva. Consulte numeração.",
    precoCentavos: 5990,
    unidade: "par",
    estoque: "Em estoque",
  },
];

export const LOJA = {
  nome: "AgroVale Rações",
  subtitulo: "Rações, pet e campo",
  endereco: "Rua das Palmeiras, 640 — Centro, Lucélia/SP",
  horario: "Segunda a sexta · 8h30 às 18h30 · Sábado · 8h30 às 13h30",
  whatsapp: "5518999990152",
  whatsappExibido: "(18) 99999-0152",
};
