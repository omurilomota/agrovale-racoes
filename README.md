# Agro Piccinini — demonstração

Demonstração de vitrine digital feita para o **Agro Piccinini** (Junqueirópolis/SP): catálogo por categoria (rações, pet e insumos), busca, lista de orçamento e **envio rápido pelo WhatsApp** (adicionar → enviar), sem login. Painel do dono guarda os orçamentos localmente (só neste navegador).

> Nome, endereço (Av. Junqueira, 1015 — Centro) e telefone fixo (18) 3841-1302 são dados públicos da loja, mapeados em dez/2026 nos guias Alo Junqueirópolis / Guia Comercial de Junqueirópolis e no CNPJ 07.432.684/0001-40 (comércio varejista de medicamentos veterinários, ativa desde 2005).
> Produtos, preços, estoque, horário e o número de WhatsApp são fictícios de referência, só para a loja avaliar o fluxo — ela confirma disponibilidade e condições ao receber o orçamento. Nenhum orçamento vai para um canal real. Não indexar (meta robots no HTML).

## Stack e comandos

React 19 · Vite 7 · TypeScript · Vitest. Sem banco e sem dependência nova.

```bash
npm ci
npm run dev
npm run typecheck
npm test
npm run build
```

## Estrutura

| Caminho | Responsabilidade |
|---|---|
| `src/data/catalogo.ts` | Produtos fictícios, categorias e dados públicos da loja |
| `src/lib/orcamento.ts` | Lista, totais e montagem da mensagem de orçamento (com testes) |
| `src/App.tsx` | Vitrine com busca/filtro, orçamento, envio e painel do dono (demonstração) |

Aceite de produto: montar o orçamento e tocar em enviar pelo WhatsApp em no máximo 2 toques no celular, a partir do catálogo.
