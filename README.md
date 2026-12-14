# AgroVale Rações — demonstração

Demonstração pública de loja agropecuária: catálogo por categoria (rações, pet e insumos), busca, lista de orçamento e **envio em 2 toques pelo WhatsApp** (adicionar → enviar), sem login. Painel do dono guarda os orçamentos localmente (só neste navegador).

> Loja, preços e telefone fictícios. Nenhum orçamento ou mensagem vai para um canal real. Não indexar (meta robots no HTML).
> Base de perfil: Agro Mais (Lucélia — rações, medicamentos, acessórios e higiene, com linhas premium citadas em posts), com Agro Tupi (Tupi Paulista — wa.me público, categorias de campo) e Agro Piccinini (Junqueirópolis — rações por animal, adubos, veterinários e acessórios) como contexto, mapeadas em dez/2026. Nome, telefone e preços são fictícios de referência; não é nenhuma delas.
> Horário: referência do Google (segunda a sexta 8h30–18h30, sábado 8h30–13h30). Outro diretório publica abertura às 9h — divergência entre fontes registrada, não tratada como fato único.
> Preços: o preço atual por item da loja real não foi publicado na pesquisa (promoção histórica de sachê em set/2026 não é preço vigente), por isso todos os preços aqui são fictícios de referência e a loja confirma disponibilidade e condições ao receber o orçamento.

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
| `src/data/catalogo.ts` | Produtos fictícios, categorias e dados da loja |
| `src/lib/orcamento.ts` | Lista, totais e montagem da mensagem de orçamento (com testes) |
| `src/App.tsx` | Vitrine com busca/filtro, orçamento, envio e painel do dono (demonstração) |

Aceite de produto: montar o orçamento e tocar em enviar pelo WhatsApp em no máximo 2 toques no celular, a partir do catálogo.
