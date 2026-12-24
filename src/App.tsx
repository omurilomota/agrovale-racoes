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

/** Bordões do letreiro rolante — identidade de balcão de loja do interior. */
const MARQUESIA = [
  "Ração pesada",
  "Campo atendido",
  "Saúde veterinária",
  "Pesou, pagou, levou",
  "Junqueirópolis e região",
];

/** Setores numerados como corredores de armazém. `alvo` casa com a categoria do catálogo. */
const SETORES = [
  { numero: "01", rotulo: "Rações", alvo: "Rações", nota: "Cães, gatos, aves e rebanho" },
  { numero: "02", rotulo: "Pet", alvo: "Pet", nota: "Mimo, cama e farmácia" },
  { numero: "03", rotulo: "Campo", alvo: "Insumos", nota: "Do cocho à cerca" },
] as const;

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
            <span className="marca-sigla" aria-hidden="true">AP</span>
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
            <div className="hero-texto">
              <p className="hero-local">{LOJA.endereco}</p>
              <h1>Ração, pet e campo.</h1>
              <p className="hero-horario">{LOJA.horario}</p>
            </div>
            <figure className="hero-figura">
              <img className="hero-foto" src="/images/hero-agro.jpg" alt="Sacos de ração kraft empilhados ao lado de caixas de milho e grãos numa loja do interior — foto ilustrativa" />
              <figcaption className="hero-legenda">Do balcão pro seu portão</figcaption>
            </figure>
          </div>
        </section>

        <div className="faixa" aria-hidden="true">
          <div className="faixa-trilha">
            {[...MARQUESIA, ...MARQUESIA].map((trecho, indice) => (
              <span key={indice} className="faixa-item">{trecho}</span>
            ))}
          </div>
        </div>

        <section className="setores" aria-label="Setores da loja">
          <div className="container setores-grid">
            {SETORES.map((setor) => (
              <button key={setor.alvo} type="button" className="setor-card" onClick={() => irParaCatalogo(setor.alvo)}>
                <span className="setor-num" aria-hidden="true">{setor.numero}</span>
                <strong>{setor.rotulo}</strong>
                <span className="setor-nota">{setor.nota}</span>
                <span className="setor-seta" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </section>

        <div className="container" id="catalogo">
          <div className="catalogo-cabeca">
            <h2>A prateleira</h2>
            <p>Catálogo da demonstração — toque num produto para ver detalhes.</p>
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
            <p className="vazio">Nenhum produto encontrado para essa busca.</p>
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
                        <span className="lider" aria-hidden="true"></span>
                        <small>por {prod.unidade}</small>
                        <span className={`carimbo${prod.estoque !== "Em estoque" ? " atencao" : ""}`}>{prod.estoque}</span>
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
              <p>Desde {LOJA.desde} em Junqueirópolis.</p>
              <p>
                <a href={LOJA.maps} target="_blank" rel="noreferrer">Como chegar</a>
              </p>
            </div>
            <div>
              <p>Fixo: {LOJA.telefoneFixo}</p>
              <p>
                WhatsApp:{" "}
                <a href={`https://wa.me/${LOJA.whatsapp}`} target="_blank" rel="noreferrer">{LOJA.whatsappExibido}</a>
              </p>
              <button type="button" className="link-dono" onClick={() => setPainelAberto(true)}>
                Área do dono (demonstração)
              </button>
            </div>
          </div>
          <p className="rodape-aviso">
            Demonstração feita para o Agro Piccinini (Junqueirópolis/SP) — nome, endereço e telefone fixo são dados públicos da loja.
            Produtos, preços, estoque e horário são fictícios, só de referência para avaliação. O orçamento desta demonstração chega no
            WhatsApp do desenvolvedor, provando o fluxo; com a loja, chega direto no número dela.
            Pedidos ficam salvos só neste navegador. Fotos ilustrativas de bancos públicos (Openverse/Wikimedia Commons) — a loja usaria fotos dos seus produtos.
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
              <p className="vazio">Sua lista está vazia. Adicione produtos da prateleira.</p>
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
                <p className="painel-nota">
                  Valores de referência. Nesta demonstração, o envio chega no WhatsApp do desenvolvedor — é a prova de que o orçamento chega.
                </p>
                <a className="botao-whats botao-cheio" href={linkWhatsApp} target="_blank" rel="noreferrer" onClick={registrarPedido}>
                  Enviar pelo WhatsApp
                </a>
                <p className="painel-ligar">
                  Prefere falar? <a href={`tel:${LOJA.telefoneFixoLink}`}>Ligue {LOJA.telefoneFixo}</a>
                </p>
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
              <p className="painel-nota">Preço de referência desta demonstração.</p>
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
