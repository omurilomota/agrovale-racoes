import { useEffect, useMemo, useState } from "react";
import { CATEGORIAS, LOJA, PRODUTOS, type Produto } from "@/data/catalogo";
import {
  adicionar,
  ajustar,
  formatarBRL,
  montarMensagemOrcamento,
  totalCentavos,
  totalUnidades,
  type LinhaOrcamento,
} from "@/lib/orcamento";

const CHAVE_ITENS = "agrovale-itens";
const CHAVE_PEDIDOS = "agrovale-pedidos";

type Pedido = {
  numero: number;
  itens: { nome: string; quantidade: number; unidade: string }[];
  totalCentavos: number;
  status: "Novo" | "Separando" | "Pronto para retirada";
  criadoEm: string;
};

function carregar<T>(chave: string, padrao: T): T {
  try {
    const bruto = localStorage.getItem(chave);
    if (bruto) return JSON.parse(bruto) as T;
  } catch {
    /* ignora */
  }
  return padrao;
}

export default function App() {
  const [itens, setItens] = useState<LinhaOrcamento[]>(() => carregar(CHAVE_ITENS, []));
  const [pedidos, setPedidos] = useState<Pedido[]>(() => carregar(CHAVE_PEDIDOS, []));
  const [categoria, setCategoria] = useState<string>("Todas");
  const [busca, setBusca] = useState("");
  const [orcamentoAberto, setOrcamentoAberto] = useState(false);
  const [painelAberto, setPainelAberto] = useState(false);
  const [selecionado, setSelecionado] = useState<Produto | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_ITENS, JSON.stringify(itens));
    } catch {
      /* ignora */
    }
  }, [itens]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_PEDIDOS, JSON.stringify(pedidos));
    } catch {
      /* ignora */
    }
  }, [pedidos]);

  const porId = useMemo(() => new Map(PRODUTOS.map((p) => [p.id, p])), []);
  const precoDe = (id: string) => porId.get(id)?.precoCentavos ?? 0;
  const quantidade = totalUnidades(itens);
  const total = totalCentavos(itens, precoDe);

  const linhas = itens
    .map((l) => {
      const prod = porId.get(l.id);
      return prod
        ? { nome: prod.nome, unidade: prod.unidade, quantidade: l.quantidade, precoCentavos: prod.precoCentavos }
        : null;
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);

  const mensagem = montarMensagemOrcamento(linhas);
  const linkWhatsApp = `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(mensagem)}`;

  function registrarPedido() {
    if (linhas.length === 0) return;
    const numero = pedidos.length > 0 ? Math.max(...pedidos.map((p) => p.numero)) + 1 : 231;
    setPedidos((atual) => [
      {
        numero,
        itens: linhas.map((l) => ({ nome: l.nome, quantidade: l.quantidade, unidade: l.unidade })),
        totalCentavos: total,
        status: "Novo",
        criadoEm: new Date().toISOString(),
      },
      ...atual,
    ]);
  }

  const rotuloDe = (cat: string) => (cat === "Insumos" ? "Campo" : cat);
  const irParaCatalogo = (cat: string) => {
    setCategoria(cat);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  const termo = busca.trim().toLowerCase();
  const visiveis = PRODUTOS.filter(
    (p) =>
      (categoria === "Todas" || p.categoria === categoria) &&
      (!termo || `${p.nome} ${p.descricao}`.toLowerCase().includes(termo)),
  );

  const qtdDe = (id: string) => itens.find((l) => l.id === id)?.quantidade ?? 0;

  return (
    <div className="shell">
      <header className="topo">
        <div className="container topo-inner">
          <a className="marca" href="#inicio" aria-label={`${LOJA.nome}, início`}>
            <span className="marca-sigla" aria-hidden="true">AV</span>
            <span>
              <strong>{LOJA.nome}</strong>
              <small>{LOJA.subtitulo}</small>
            </span>
          </a>
          <span className="selo-demo">Demonstração</span>
          <button type="button" className="botao-orc" onClick={() => setOrcamentoAberto(true)} aria-label={`Abrir orçamento, ${quantidade} itens`}>
            Orçamento
            {quantidade > 0 ? <span className="orc-contagem">{quantidade}</span> : null}
          </button>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="hero-local">{LOJA.endereco}</p>
              <h1>Rações, pet e insumos.<br />Preço de balcão, pedido em 2 toques.</h1>
              <p className="hero-sub">
                Monte sua lista no catálogo, envie pelo WhatsApp e retire na loja —
                sem cadastro e sem precisar ligar para perguntar preço.
              </p>
              <div className="hero-acoes">
                <a className="botao-add hero-cta" href="#catalogo">Ver o catálogo</a>
                <a
                  className="hero-parceria"
                  href={`https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent("Olá! Quero falar sobre compra de insumos e parceria.")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Falar sobre parceria
                </a>
              </div>
              <p className="hero-horario">{LOJA.horario} · {LOJA.whatsappExibido}</p>
            </div>
            <img className="hero-foto" src="/images/hero-agro.jpg" alt="Corredor de loja agropecuária com produtos em prateleiras — foto ilustrativa" />
          </div>
        </section>

        <section className="setores" aria-label="Setores da loja">
          <div className="container setores-grid">
            <button type="button" className="setor-card" onClick={() => irParaCatalogo("Rações")}>
              <strong>Rações</strong>
              <span>Cães, gatos, aves, suínos e bovinos. Sacos de 5 kg a 40 kg, linhas premium sob consulta.</span>
              <em>Ver produtos →</em>
            </button>
            <button type="button" className="setor-card" onClick={() => irParaCatalogo("Pet")}>
              <strong>Pet</strong>
              <span>Alimento úmido, antipulgas, cama e acessórios para cães e gatos.</span>
              <em>Ver produtos →</em>
            </button>
            <button type="button" className="setor-card" onClick={() => irParaCatalogo("Insumos")}>
              <strong>Campo</strong>
              <span>Sal mineral, núcleo, milho para ração, adubo, tela e material de trabalho.</span>
              <em>Ver produtos →</em>
            </button>
          </div>
        </section>

        <div className="container" id="catalogo">
          <div className="catalogo-cabeca">
            <h2>Catálogo</h2>
            <p>Preços de referência da demonstração. Confirmamos estoque e condições no WhatsApp.</p>
          </div>
          <div className="busca-linha">
            <label className="sr-only" htmlFor="busca">Buscar produto</label>
            <input
              id="busca"
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar ração, sal mineral, tela…"
            />
          </div>
          <div className="chips" role="group" aria-label="Filtrar por categoria">
            {["Todas", ...CATEGORIAS].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip${categoria === cat ? " ativo" : ""}`}
                aria-pressed={categoria === cat}
                onClick={() => setCategoria(cat)}
              >
                {rotuloDe(cat)}
              </button>
            ))}
          </div>

          {visiveis.length === 0 ? (
            <p className="vazio">Nenhum produto encontrado para essa busca. Pede no WhatsApp que a gente confere o estoque.</p>
          ) : (
            <div className="grade-produtos">
              {visiveis.map((prod: Produto) => {
                const qtd = qtdDe(prod.id);
                return (
                  <article key={prod.id} className="produto-card">
                      <button type="button" className="produto-foto-btn" onClick={() => setSelecionado(prod)} aria-label={`Ver detalhes de ${prod.nome}`}>
                        <img src={prod.imagem} alt={`Foto ilustrativa de ${prod.nome}`} loading="lazy" />
                      </button>
                    <div className="produto-corpo">
                      <div className="produto-topo">
                        <h2>
                          <button type="button" className="produto-nome-btn" onClick={() => setSelecionado(prod)} aria-label={`Ver detalhes de ${prod.nome}`}>
                            {prod.nome}
                          </button>
                        </h2>
                      </div>
                      <div className="produto-rodape">
                        <strong>{formatarBRL(prod.precoCentavos)}</strong>
                        <small>por {prod.unidade}</small>
                        <span className={`produto-estoque${prod.estoque === "Sob encomenda" ? " encomenda" : ""}`}>{prod.estoque}</span>
                      </div>
                      <div className="produto-acoes">
                        {qtd === 0 ? (
                          <button type="button" className="botao-add" onClick={() => setItens((c) => adicionar(c, prod.id))} aria-label={`Adicionar ${prod.nome} à lista`}>
                            Adicionar à lista
                          </button>
                        ) : (
                          <div className="stepper" role="group" aria-label={`Quantidade de ${prod.nome}`}>
                            <button type="button" onClick={() => setItens((c) => ajustar(c, prod.id, -1))} aria-label={`Tirar um de ${prod.nome}`}>−</button>
                            <span>{qtd}</span>
                            <button type="button" onClick={() => setItens((c) => adicionar(c, prod.id))} aria-label={`Adicionar outro ${prod.nome}`}>+</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        <footer className="rodape">
          <div className="container rodape-inner">
            <div>
              <strong>{LOJA.nome}</strong>
              <p>{LOJA.endereco}</p>
              <p>{LOJA.horario}</p>
            </div>
            <div>
              <p>
                <a href={`https://wa.me/${LOJA.whatsapp}`} target="_blank" rel="noreferrer">{LOJA.whatsappExibido}</a>
              </p>
              <button type="button" className="link-dono" onClick={() => setPainelAberto(true)}>
                Área do dono (demonstração)
              </button>
            </div>
          </div>
          <p className="rodape-aviso">
            Demonstração pública — loja, preços e telefone fictícios. Pedidos de orçamento ficam salvos só neste navegador.
            Fotos ilustrativas de bancos públicos (Openverse/Wikimedia Commons) — a loja real usaria fotos dos seus produtos.
          </p>
          <p className="rodape-credito">
            <a href="https://wa.me/5518998133524" target="_blank" rel="noreferrer" aria-label="Falar com Murilo Mota no WhatsApp">
              Desenvolvido por Murilo Mota · 55 (18) 99813-3524
            </a>
          </p>
        </footer>
        {quantidade > 0 ? <div className="espaco-barra" /> : null}
      </main>

      {quantidade > 0 && !orcamentoAberto ? (
        <div className="barra-fixa">
          <div className="container barra-inner">
            <span aria-live="polite">{quantidade} {quantidade === 1 ? "item" : "itens"} · {formatarBRL(total)}</span>
            <div className="barra-acoes">
              <button type="button" className="botao-secundario" onClick={() => setOrcamentoAberto(true)}>Ver lista</button>
              <a className="botao-whats" href={linkWhatsApp} target="_blank" rel="noreferrer" onClick={registrarPedido}>
                Enviar orçamento
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {orcamentoAberto ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Seu orçamento">
          <div className="painel-lateral">
            <div className="painel-cabeca">
              <h2>Seu orçamento</h2>
              <button type="button" className="botao-fechar" onClick={() => setOrcamentoAberto(false)} aria-label="Fechar orçamento">×</button>
            </div>
            {linhas.length === 0 ? (
              <p className="vazio">Sua lista está vazia. Adicione produtos do catálogo.</p>
            ) : (
              <>
                <ul className="orc-lista">
                  {itens.map((linha) => {
                    const prod = porId.get(linha.id);
                    if (!prod) return null;
                    return (
                      <li key={linha.id}>
                        <div>
                          <strong>{prod.nome}</strong>
                          <small>{formatarBRL(prod.precoCentavos)} / {prod.unidade}</small>
                        </div>
                        <div className="stepper">
                          <button type="button" onClick={() => setItens((c) => ajustar(c, linha.id, -1))} aria-label={`Tirar um de ${prod.nome}`}>−</button>
                          <span>{linha.quantidade}</span>
                          <button type="button" onClick={() => setItens((c) => adicionar(c, linha.id))} aria-label={`Adicionar outro ${prod.nome}`}>+</button>
                        </div>
                        <strong>{formatarBRL(prod.precoCentavos * linha.quantidade)}</strong>
                      </li>
                    );
                  })}
                </ul>
                <p className="orc-total">Total estimado: <strong>{formatarBRL(total)}</strong></p>
                <p className="painel-nota">Retirada no balcão ou entrega a combinar. Pagamento na retirada (demonstração).</p>
                <p className="painel-nota">Valores de referência desta demonstração. Ao enviar, a loja confirma disponibilidade e condições reais.</p>
                <a className="botao-whats botao-cheio" href={linkWhatsApp} target="_blank" rel="noreferrer" onClick={registrarPedido}>
                  Enviar pelo WhatsApp
                </a>
              </>
            )}
          </div>
        </div>
      ) : null}

      {selecionado ? (
        <div className="overlay overlay-centro" role="dialog" aria-modal="true" aria-label={`Detalhes de ${selecionado.nome}`}>
          <div className="detalhe-card">
            <img className="detalhe-foto" src={selecionado.imagem} alt={`Foto ilustrativa de ${selecionado.nome}`} />
            <div className="detalhe-corpo">
              <div className="painel-cabeca">
                <h2>{selecionado.nome}</h2>
                <button type="button" className="botao-fechar" onClick={() => setSelecionado(null)} aria-label="Fechar detalhes">×</button>
              </div>
              <p className="detalhe-meta">{rotuloDe(selecionado.categoria)} · {selecionado.estoque}</p>
              <p className="detalhe-descricao">{selecionado.descricao}</p>
              <p className="detalhe-preco">
                <strong>{formatarBRL(selecionado.precoCentavos)}</strong> por {selecionado.unidade}
              </p>
              <p className="painel-nota">Preço de referência desta demonstração — estoque e condições confirmados no WhatsApp.</p>
              <button
                type="button"
                className="botao-whats botao-cheio"
                onClick={() => {
                  setItens((c) => adicionar(c, selecionado.id));
                  setSelecionado(null);
                  setOrcamentoAberto(true);
                }}
              >
                Adicionar à lista
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {painelAberto ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Painel do dono">
          <div className="painel-lateral painel-largo">
            <div className="painel-cabeca">
              <h2>Orçamentos recebidos</h2>
              <button type="button" className="botao-fechar" onClick={() => setPainelAberto(false)} aria-label="Fechar painel">×</button>
            </div>
            <p className="painel-nota">Demonstração — pedidos salvos só neste navegador, para você avaliar o fluxo do balcão.</p>
            {pedidos.length === 0 ? (
              <p className="vazio">Nenhum orçamento ainda. Envie um pela loja para vê-lo aparecer aqui.</p>
            ) : (
              <ul className="pedidos-lista">
                {pedidos.map((pedido) => (
                  <li key={pedido.numero}>
                    <div className="pedido-topo">
                      <strong>Orçamento #{pedido.numero}</strong>
                      <span>{formatarBRL(pedido.totalCentavos)}</span>
                    </div>
                    <p>{pedido.itens.map((i) => `${i.quantidade}x ${i.nome}`).join(" · ")}</p>
                    <label>
                      Status
                      <select
                        value={pedido.status}
                        onChange={(e) =>
                          setPedidos((atual) =>
                            atual.map((p) => (p.numero === pedido.numero ? { ...p, status: e.target.value as Pedido["status"] } : p)),
                          )
                        }
                        aria-label={`Status do orçamento ${pedido.numero}`}
                      >
                        <option>Novo</option>
                        <option>Separando</option>
                        <option>Pronto para retirada</option>
                      </select>
                    </label>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="botao-secundario escuro" onClick={() => { setPedidos([]); setItens([]); }}>
              Limpar dados da demonstração
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
