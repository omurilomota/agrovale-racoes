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
 * Demonstração feita para o Agro Piccinini (Junqueirópolis/SP).
 * Dados públicos da loja mapeados em dez/2026: nome fantasia, endereço
 * (Av. Junqueira, 1015 — Centro) e telefone fixo (18) 3841-1302 constam em
 * guias públicos (Alo Junqueirópolis, Guia Comercial de Junqueirópolis) e no
 * CNPJ 07.432.684/0001-40 (Jorge Ailton Piccinini & Cia Ltda — comércio
 * varejista de medicamentos veterinários, ativa desde 2005).
 * Produtos, preços, estoque e horário são fictícios de referência, só para a
 * loja avaliar o fluxo — ela confirma disponibilidade e condições ao receber
 * o orçamento. Nesta demonstração o orçamento chega no WhatsApp real do
 * desenvolvedor; com a loja, passa a chegar no número dela.
 */
export const PRODUTOS: Produto[] = [
  {
    id: "racao-caes-adultos",
    imagem: "/images/prod/racao-caes-adultos.jpg",
    nome: "Ração cães adultos carne 15 kg",
    categoria: "Rações",
    descricao: "Saco lacrado para cães adultos, sabor carne. Linhas premium sob consulta na loja.",
    precoCentavos: 13990,
    unidade: "saco 15 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-gatos-castrados",
    imagem: "/images/prod/racao-gatos-castrados.jpg",
    nome: "Ração gatos castrados 10,5 kg",
    categoria: "Rações",
    descricao: "Saco lacrado para gatos castrados, com controle de peso e suporte à saúde urinária.",
    precoCentavos: 11280,
    unidade: "saco 10,5 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-frango-crescimento",
    imagem: "/images/prod/racao-frango-crescimento.jpg",
    nome: "Ração crescimento para frangos 25 kg",
    categoria: "Rações",
    descricao: "Saco lacrado de crescimento para frangos, com proteína e energia para a fase inicial.",
    precoCentavos: 9290,
    unidade: "saco 25 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-lactacao-vacas",
    imagem: "/images/prod/racao-lactacao-vacas.jpg",
    nome: "Ração lactação para vacas 40 kg",
    categoria: "Rações",
    descricao: "Saco de 40 kg para vacas em lactação, com minerais balanceados para a produção de leite.",
    precoCentavos: 11850,
    unidade: "saco 40 kg",
    estoque: "Em estoque",
  },
  {
    id: "racao-suinos-engorda",
    imagem: "/images/prod/racao-suinos-engorda.jpg",
    nome: "Ração suínos engorda 25 kg",
    categoria: "Rações",
    descricao: "Saco de terminação lacrado, para conversão eficiente na engorda.",
    precoCentavos: 8430,
    unidade: "saco 25 kg",
    estoque: "Em estoque",
  },
  {
    id: "mistura-passaros",
    imagem: "/images/prod/mistura-passaros.jpg",
    nome: "Mistura para pássaros 5 kg",
    categoria: "Rações",
    descricao: "Mistura de sementes selecionadas para pássaros de gaiola e viveiro, saco de 5 kg.",
    precoCentavos: 3490,
    unidade: "saco 5 kg",
    estoque: "Em estoque",
  },
  {
    id: "sache-caes",
    imagem: "/images/prod/sache-caes.jpg",
    nome: "Sachê úmido para cães 100 g",
    categoria: "Pet",
    descricao: "Alimento úmido complementar para cães, sachê de 100 g vendido por unidade.",
    precoCentavos: 249,
    unidade: "unidade",
    estoque: "Em estoque",
  },
  {
    id: "caminha-pet",
    imagem: "/images/prod/caminha-pet.jpg",
    nome: "Caminha pet nº 3",
    categoria: "Pet",
    descricao: "Cama lavável para cães de porte médio, para o descanso em casa.",
    precoCentavos: 8990,
    unidade: "unidade",
    estoque: "Em estoque",
  },
  {
    id: "antipulgas-caes",
    imagem: "/images/prod/antipulgas-caes.jpg",
    nome: "Antipulgas para cães (pipeta)",
    categoria: "Pet",
    descricao: "Pipeta mensal contra pulgas para cães. Informe porte e peso ao pedir — a loja confirma a indicação.",
    precoCentavos: 4590,
    unidade: "unidade",
    estoque: "Em estoque",
  },
  {
    id: "sal-mineral",
    imagem: "/images/prod/sal-mineral.jpg",
    nome: "Sal mineral bovinos 25 kg",
    categoria: "Insumos",
    descricao: "Saco de 25 kg para suplementação mineral de rotina no cocho.",
    precoCentavos: 3890,
    unidade: "saco 25 kg",
    estoque: "Em estoque",
  },
  {
    id: "nucleo-mineral-bovinos",
    imagem: "/images/prod/nucleo-mineral-bovinos.jpg",
    nome: "Núcleo mineral para bovinos 30 kg",
    categoria: "Insumos",
    descricao: "Saco de 30 kg para correção mineral da dieta do rebanho.",
    precoCentavos: 7640,
    unidade: "saco 30 kg",
    estoque: "Últimas unidades",
  },
  {
    id: "adubo-organico",
    imagem: "/images/prod/adubo-organico.jpg",
    nome: "Adubo orgânico composto 20 kg",
    categoria: "Insumos",
    descricao: "Composto orgânico em saco de 20 kg, para horta, pomar e jardim.",
    precoCentavos: 4290,
    unidade: "saco 20 kg",
    estoque: "Em estoque",
  },
  {
    id: "substrato-mudas",
    imagem: "/images/prod/substrato-mudas.jpg",
    nome: "Substrato para mudas 5 kg",
    categoria: "Insumos",
    descricao: "Saco de 5 kg para mudas, vasos e canteiros.",
    precoCentavos: 1990,
    unidade: "saco 5 kg",
    estoque: "Em estoque",
  },
  {
    id: "milho-selecionado",
    imagem: "/images/prod/milho-selecionado.jpg",
    nome: "Milho selecionado para ração — saca 20 kg",
    categoria: "Insumos",
    descricao: "Saca de 20 kg de grãos limpos e secos para moagem na propriedade. Sob encomenda.",
    precoCentavos: 5490,
    unidade: "saca 20 kg",
    estoque: "Sob encomenda",
  },
  {
    id: "tela-alambrado",
    imagem: "/images/prod/tela-alambrado.jpg",
    nome: "Tela alambrado galvanizada — rolo 20 m",
    categoria: "Insumos",
    descricao: "Rolo de 20 m galvanizado para cercas, viveiros e proteção de hortas.",
    precoCentavos: 18900,
    unidade: "rolo 20 m",
    estoque: "Em estoque",
  },
  {
    id: "bota-pvc",
    imagem: "/images/prod/bota-pvc.jpg",
    nome: "Bota PVC cano longo",
    categoria: "Insumos",
    descricao: "Bota PVC cano longo para trabalho no campo e na chuva. Consulte a numeração.",
    precoCentavos: 5990,
    unidade: "par",
    estoque: "Em estoque",
  },
];

export const LOJA = {
  nome: "Agro Piccinini",
  subtitulo: "Rações, veterinária e campo",
  endereco: "Avenida Junqueira, 1015 — Centro, Junqueirópolis/SP",
  horario: "Segunda a sexta · 8h às 18h · Sábado · 8h às 12h",
  telefoneFixo: "(18) 3841-1302",
  telefoneFixoLink: "01838411302",
  desde: "2005",
  maps: "https://www.google.com/maps?q=Avenida+Junqueira,+1015,+Junqueir%C3%B3polis,+SP",
  // Destino do orçamento NESTA DEMONSTRAÇÃO: número real do desenvolvedor,
  // para provar que o fluxo chega de ponta a ponta. Ao fechar com a loja,
  // troque pelo WhatsApp dela (só dígitos, com DDI+DDD) e ajuste o exibido.
  whatsapp: "5518998133524",
  whatsappExibido: "(18) 99813-3524",
};
