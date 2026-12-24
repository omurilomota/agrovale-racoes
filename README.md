# Agro Piccinini — demonstração

Demonstração de vitrine digital feita para o **Agro Piccinini** (Junqueirópolis/SP): catálogo por categoria (rações, pet e insumos), busca, lista de orçamento e **envio rápido pelo WhatsApp** (adicionar → enviar), sem login. Painel do dono guarda os orçamentos localmente (só neste navegador).

> Nome, endereço (Av. Junqueira, 1015 — Centro) e telefone fixo (18) 3841-1302 são dados públicos da loja, mapeados em dez/2026 nos guias Alo Junqueirópolis / Guia Comercial de Junqueirópolis e no CNPJ 07.432.684/0001-40 (comércio varejista de medicamentos veterinários, ativa desde 2005).
> Produtos, preços, estoque e horário são fictícios de referência, só para a loja avaliar o fluxo. Nesta demonstração, o orçamento chega no WhatsApp real do desenvolvedor — prova de que o envio funciona de ponta a ponta. Não indexar (meta robots no HTML).

## Para apontar para a loja de verdade

O fluxo não muda; só muda o destino. Em `src/data/catalogo.ts`:

1. `LOJA.whatsapp` → número real da loja, só dígitos com DDI e DDD (ex.: `5518998887766`);
2. `LOJA.whatsappExibido` → o mesmo número formatado (ex.: `(18) 98888-7766`).

Se a loja não tiver WhatsApp, o painel de orçamento já oferece ligar para o fixo (`tel:`), então o cliente nunca fica sem canal.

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
