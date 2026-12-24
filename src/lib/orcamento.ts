export type LinhaOrcamento = { id: string; quantidade: number };

export function adicionar(linhas: LinhaOrcamento[], id: string): LinhaOrcamento[] {
  const existente = linhas.find((l) => l.id === id);
  if (existente) {
    return linhas.map((l) => (l.id === id ? { ...l, quantidade: l.quantidade + 1 } : l));
  }
  return [...linhas, { id, quantidade: 1 }];
}

export function ajustar(linhas: LinhaOrcamento[], id: string, delta: number): LinhaOrcamento[] {
  return linhas
    .map((l) => (l.id === id ? { ...l, quantidade: l.quantidade + delta } : l))
    .filter((l) => l.quantidade > 0);
}

export function totalUnidades(linhas: LinhaOrcamento[]): number {
  return linhas.reduce((soma, l) => soma + l.quantidade, 0);
}

export function totalCentavos(linhas: LinhaOrcamento[], precoDe: (id: string) => number): number {
  return linhas.reduce((soma, l) => soma + precoDe(l.id) * l.quantidade, 0);
}

export function formatarBRL(centavos: number): string {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export type LinhaDetalhada = { nome: string; unidade: string; quantidade: number; precoCentavos: number };

export function montarMensagemOrcamento(linhas: LinhaDetalhada[]): string {
  const partes = ["Olá! Quero um orçamento no Agro Piccinini:", ""];
  let total = 0;
  for (const linha of linhas) {
    const subtotal = linha.precoCentavos * linha.quantidade;
    total += subtotal;
    partes.push(
      `• ${linha.quantidade}x ${linha.nome} (${linha.unidade}) — ${formatarBRL(subtotal)}`,
    );
  }
  partes.push("", `Total estimado: ${formatarBRL(total)}`, "Podem confirmar disponibilidade? Obrigado!");
  return partes.join("\n");
}
