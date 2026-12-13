export type Produto = {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  precoCentavos: number;
  unidade: string;
  estoque: string;
};

export const CATEGORIAS = ["Rações", "Pet", "Insumos"] as const;

export const PRODUTOS: Produto[] = [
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
    id: "nucleo-mineral-bovinos",
    nome: "Núcleo mineral para bovinos 30 kg",
    categoria: "Rações",
    descricao: "Mistura mineral para correção da dieta do rebanho.",
    precoCentavos: 7640,
    unidade: "saco 30 kg",
    estoque: "Últimas unidades",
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
    id: "racao-caes-adultos",
    nome: "Ração cães adultos carne 15 kg",
    categoria: "Pet",
    descricao: "Alimento completo para cães adultos, sabor carne.",
    precoCentavos: 13990,
    unidade: "saco 15 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-gatos-castrados",
    nome: "Ração gatos castrados 10,5 kg",
    categoria: "Pet",
    descricao: "Controle de peso e saúde urinária para gatos castrados.",
    precoCentavos: 11280,
    unidade: "saco 10,5 kg",
    estoque: "Em estoque",
  },
  {
    id: "sache-caes",
    nome: "Sachê úmido para cães 100 g",
    categoria: "Pet",
    descricao: "Alimento úmido complementar, vendido por unidade.",
    precoCentavos: 249,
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
    id: "milho-selecionado",
    nome: "Milho selecionado para ração — saca 20 kg",
    categoria: "Insumos",
    descricao: "Grãos limpos e secos para moagem na propriedade.",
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
  {
    id: "mistura-mineral-avess",
    nome: "Mistura mineral para aves 10 kg",
    categoria: "Insumos",
    descricao: "Complemento mineral para criação de galinhas poedeiras.",
    precoCentavos: 3290,
    unidade: "saco 10 kg",
    estoque: "Em estoque",
  },
];

export const LOJA = {
  nome: "AgroVale Rações",
  subtitulo: "Ração, pet e insumos",
  endereco: "Rodovia SP-294, km 512 — Distrito Industrial, Junqueirópolis/SP",
  horario: "Segunda a sexta · 7h30 às 18h · Sábado · 7h30 às 12h",
  whatsapp: "5518999990152",
  whatsappExibido: "(18) 99999-0152",
};
