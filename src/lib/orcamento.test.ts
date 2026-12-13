import { describe, expect, it } from "vitest";
import { adicionar, ajustar, montarMensagemOrcamento, totalCentavos, totalUnidades } from "./orcamento";

const precos: Record<string, number> = { racao: 9290, sal: 3890 };

describe("orçamento", () => {
  it("adiciona por saco/unidade, soma e remove ao zerar", () => {
    let linhas = adicionar([], "racao");
    linhas = adicionar(linhas, "racao");
    linhas = adicionar(linhas, "sal");
    expect(totalUnidades(linhas)).toBe(3);
    expect(totalCentavos(linhas, (id) => precos[id])).toBe(9290 * 2 + 3890);
    linhas = ajustar(linhas, "racao", -2);
    expect(linhas).toEqual([{ id: "sal", quantidade: 1 }]);
  });

  it("mensagem traz itens com unidade e total estimado", () => {
    const msg = montarMensagemOrcamento([
      { nome: "Ração crescimento para frangos 25 kg", unidade: "saco 25 kg", quantidade: 3, precoCentavos: 9290 },
    ]).replaceAll(" ", " ");
    expect(msg).toContain("3x Ração crescimento para frangos 25 kg (saco 25 kg) — R$ 278,70");
    expect(msg).toContain("Total estimado: R$ 278,70");
    expect(msg).toContain("confirmar disponibilidade");
  });
});
