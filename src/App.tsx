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

const CORES: Record<string, string> = {
  "Rações": "#33513a",
  Pet: "#a8642c",
  Insumos: "#5b6b3a",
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

function iniciais(nome: string): string {
  const partes = nome.split(/\s+/).filter(Boolean);
  return ((partes[0]?.[0] ?? "?") + (partes[1]?.[0] ?? "")).toUpperCase();
}

function PawIcon({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
      <ellipse cx="5" cy="11" rx="2" ry="2.8" transform="rotate(-18 5 11)" />
      <ellipse cx="9.5" cy="7.5" rx="2.1" ry="3" transform="rotate(-6 9.5 7.5)" />
      <ellipse cx="14.5" cy="7.5" rx="2.1" ry="3" transform="rotate(6 14.5 7.5)" />
      <ellipse cx="19" cy="11" rx="2" ry="2.8" transform="rotate(18 19 11)" />
      <ellipse cx="12" cy="16.5" rx="5.2" ry="4.2" />
    </svg>
  );
}

export default function App() {
  const [itens, setItens] = useState<LinhaOrcamento[]>(() => carregar(CHAVE_ITENS, []));
  const [pedidos, setPedidos] = useState<Pedido[]>(() => carregar(CHAVE_PEDIDOS, []));
  const [categoria, setCategoria] = useState<string>("Todas");
  const [busca, setBusca] = useState("");
  const [orcamentoAberto, setOrcamentoAberto] = useState(false);
  const [painelAberto, setPainelAberto] = useState(false);
  const [publico, setPublico] = useState("Todos");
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

  const publicoDe = (p: Produto): string => {
    const t = `${p.id} ${p.nome}`.toLowerCase();
    if (/caes|cachorro|sache|caminha|antipulgas/.test(t)) return "Cães";
    if (/gatos|gato/.test(t)) return "Gatos";
    if (/frango|passaros|aves/.test(t)) return "Aves";
    if (/vacas|bovinos|sal-mineral|nucleo/.test(t)) return "Bovinos";
    if (/suinos/.test(t)) return "Suínos";
    return "Campo";
  };
  const PUBLICOS = ["Todos", "Cães", "Gatos", "Aves", "Bovinos", "Suínos", "Campo"];

  const termo = busca.trim().toLowerCase();
  const visiveis = PRODUTOS.filter(
    (p) =>
      (categoria === "Todas" || p.categoria === categoria) &&
      (publico === "Todos" || publicoDe(p) === publico) &&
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
          <div className="container">
            <p className="hero-local">{LOJA.endereco}</p>
            <h1>Ração e insumo no <em>preço do balcão</em>, pedido em 2 toques.</h1>
            <p className="hero-sub">
              Monte sua lista de sacos e produtos, toque em enviar e receba a confirmação no WhatsApp —
              sem cadastro e sem precisar vir até a loja para perguntar preço.
            </p>
            <div className="busca-linha">
              <label className="sr-only" htmlFor="busca">Buscar produto</label>
              <input
                id="busca"
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar ração, sal mineral, tela…"
              />
              <a className="hero-tel" href={`tel:+55${LOJA.whatsapp.slice(2)}`}>
                {LOJA.whatsappExibido}
              </a>
            </div>
            <p className="hero-horario">{LOJA.horario}</p>
            <ol className="como-funciona" aria-label="Como funciona">
              <li><strong>1. Busque</strong> no catálogo</li>
              <li><strong>2. Adicione</strong> à lista</li>
              <li><strong>3. Envie</strong> o orçamento</li>
            </ol>
            <div className="hero-midia">
              <span className="paw-trilha" aria-hidden="true">
                <PawIcon style={{ top: "7%", left: "3%", width: 26, opacity: 0.35, transform: "rotate(-14deg)" }} />
                <PawIcon style={{ top: "16%", left: "6%", width: 22, opacity: 0.28, transform: "rotate(10deg)" }} />
                <PawIcon style={{ top: "10%", right: "4%", width: 24, opacity: 0.3, transform: "rotate(16deg)" }} />
                <PawIcon style={{ bottom: "18%", left: "4%", width: 20, opacity: 0.22, transform: "rotate(-8deg)" }} />
              </span>
              <img className="hero-foto-main" src="/images/dog1.webp" alt="Cachorro de estimação — foto ilustrativa" />
              <img className="hero-foto-menor" src="/images/cavalos.jpg" alt="Cavalos em estábulo — foto ilustrativa" />
              <span className="hero-selo">Ração · Pet · Campo</span>
            </div>
          </div>
        </section>

        <section className="beneficios" aria-label="Vantagens da loja">
          <div className="container beneficios-grid">
            <div className="beneficio">
              <PawIcon />
              <div>
                <strong>Preço de balcão, sem precisar ligar</strong>
                <p>Você vê o valor no catálogo e já manda a lista pronta.</p>
              </div>
            </div>
            <div className="beneficio">
              <PawIcon />
              <div>
                <strong>Estoque confirmado no WhatsApp</strong>
                <p>A loja responde com disponibilidade real antes de você sair de casa.</p>
              </div>
            </div>
            <div className="beneficio">
              <PawIcon />
              <div>
                <strong>Retirada no balcão em minutos</strong>
                <p>Pedido separado pelo nome, sem fila esperando atendimento.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <div className="chips" role="group" aria-label="Filtrar por categoria">
            {["Todas", ...CATEGORIAS].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip${categoria === cat ? " ativo" : ""}`}
                aria-pressed={categoria === cat}
                onClick={() => setCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="chips publico-chips" role="group" aria-label="Filtrar por animal ou uso">
            <span className="chips-rotulo">Para quem:</span>
            {PUBLICOS.map((pub) => (
              <button
                key={pub}
                type="button"
                className={`chip${publico === pub ? " ativo" : ""}`}
                aria-pressed={publico === pub}
                onClick={() => setPublico(pub)}
              >
                {pub}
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
                    {prod.imagem ? (
                      <img className="produto-foto" src={prod.imagem} alt={`Foto ilustrativa de ${prod.nome}`} loading="lazy" />
                    ) : (
                      <div className="produto-marca" style={{ background: CORES[prod.categoria] }} aria-hidden="true">
                        {iniciais(prod.nome)}
                      </div>
                    )}
                    <div className="produto-corpo">
                      <div className="produto-topo">
                        <h2>{prod.nome}</h2>
                        <span className={`estoque${prod.estoque === "Sob encomenda" ? " encomenda" : ""}`}>{prod.estoque}</span>
                      </div>
                      <p>{prod.descricao}</p>
                      <div className="produto-rodape">
                        <strong>{formatarBRL(prod.precoCentavos)}</strong>
                        <small>por {prod.unidade}</small>
                      </div>
                      <div className="produto-acoes">
                        <button type="button" className="botao-detalhe" onClick={() => setSelecionado(prod)} aria-label={`Ver detalhes de ${prod.nome}`}>
                          Ver detalhes
                        </button>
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

        <section className="visite" aria-label="Visite a loja">
          <div className="container">
            <h2>Visite a loja</h2>
            <div className="visite-grid">
              <div className="visite-card">
                <strong>Endereço</strong>
                <p>{LOJA.endereco}</p>
                <a href="https://maps.google.com/?q=Rua+das+Palmeiras+640+Luc%C3%A9lia+SP" target="_blank" rel="noreferrer">Abrir no mapa</a>
              </div>
              <div className="visite-card">
                <strong>Horários</strong>
                <p>{LOJA.horario}</p>
              </div>
              <div className="visite-card">
                <strong>Pedir agora</strong>
                <p>
                  <a href={`tel:+55${LOJA.whatsapp.slice(2)}`}>{LOJA.whatsappExibido}</a>
                </p>
                <p>WhatsApp para orçamentos e disponibilidade.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="rodape">
          <div className="paw-strip" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <PawIcon key={i} className={i % 2 ? "paw-strip-item inclinada" : "paw-strip-item"} />
            ))}
          </div>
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
            Fotos ilustrativas: acervo de demonstrações e Wikimedia Commons (CC BY-SA 4.0, cavalos).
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
            <div className="painel-cabeca">
              <h2>{selecionado.nome}</h2>
              <button type="button" className="botao-fechar" onClick={() => setSelecionado(null)} aria-label="Fechar detalhes">×</button>
            </div>
            {selecionado.imagem ? (
              <img className="detalhe-foto" src={selecionado.imagem} alt={`Foto ilustrativa de ${selecionado.nome}`} />
            ) : (
              <div className="produto-marca detalhe-marca" style={{ background: CORES[selecionado.categoria] }} aria-hidden="true">
                {iniciais(selecionado.nome)}
              </div>
            )}
            <p className="detalhe-descricao">{selecionado.descricao}</p>
            <p className="detalhe-preco">
              <strong>{formatarBRL(selecionado.precoCentavos)}</strong> por {selecionado.unidade} · {selecionado.estoque} · {selecionado.categoria}
            </p>
            <p className="painel-nota">Preço de referência desta demonstração — confirme disponibilidade e condições no WhatsApp.</p>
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
