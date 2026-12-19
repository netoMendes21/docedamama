import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router";
import { CartaoProduto } from "./componentes";
import { categorias, itensCatalogo } from "./conteudo";
import { FotoAmpliada } from "./foto-ampliada";
import { TextoLiquido } from "./texto-liquido";
import { useAparicaoDosCards } from "./use-aparicao-dos-cards";

const tamanhoLote = 12;

function normalizarBusca(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

export function Catalogo() {
  const [parametros, setParametros] = useSearchParams();
  const { hash } = useLocation();
  const [idFoto, setIdFoto] = useState<string | null>(null);
  const [limite, setLimite] = useState(() =>
    typeof IntersectionObserver === "undefined" ? itensCatalogo.length : tamanhoLote,
  );
  const fimDaGrade = useRef<HTMLDivElement>(null);
  const filtro =
    parametros.get("categoria") ??
    (hash === "#celebracao" ? "bolos-decorados" : null);
  const categoria = categorias.find(({ id }) => id === filtro)?.id;
  const busca = parametros.get("busca") ?? "";
  const resultados = useMemo(() => {
    const termos = normalizarBusca(busca).split(/\s+/).filter(Boolean);
    return itensCatalogo.filter((item) => {
      if (categoria && item.categoria !== categoria) return false;
      const tipo = categorias.find(({ id }) => id === item.categoria)?.nome;
      const texto = normalizarBusca(`${item.nome} ${item.descricao} ${tipo}`);
      return termos.every((termo) => texto.includes(termo));
    });
  }, [busca, categoria]);
  const visiveis = useMemo(() => resultados.slice(0, limite), [resultados, limite]);
  const galeria = useAparicaoDosCards(visiveis);
  const indiceFoto = resultados.findIndex(({ id }) => id === idFoto);

  useEffect(() => {
    const marcador = fimDaGrade.current;
    if (!marcador || limite >= resultados.length) return;

    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;

      observador.disconnect();
      setLimite((atual) => Math.min(atual + tamanhoLote, resultados.length));
    }, { rootMargin: "0px 0px 220px 0px" });
    observador.observe(marcador);
    return () => observador.disconnect();
  }, [limite, resultados.length]);

  function atualizarFiltro(chave: "categoria" | "busca", valor: string) {
    const proximos = new URLSearchParams(parametros);
    if (valor) proximos.set(chave, valor);
    else proximos.delete(chave);
    setParametros(proximos, {
      replace: chave === "busca",
      preventScrollReset: true,
    });
  }

  return (
    <>
      <section className="mama-catalogo-abertura">
        <div className="wrap page-intro">
          <TextoLiquido tag="h1" inicio="Catálogo de" destaque="bolos e doces" />
          <p>
            Escolha uma categoria ou busque pelo nome. Abra a foto de um bolo
            para ampliar a imagem e consultar sabores, disponibilidade e valores.
          </p>
        </div>
      </section>

      <section
        className="wrap catalogo-galeria"
        id="produtos"
        aria-labelledby="produtos-titulo"
      >
        <h2 id="produtos-titulo" className="sr-only">
          Produtos do catálogo
        </h2>
        <div className="catalogo-filtros">
          <div
            className="catalogo-categorias"
            role="group"
            aria-label="Filtrar por categoria"
          >
            <button
              type="button"
              aria-pressed={!categoria}
              onClick={() => atualizarFiltro("categoria", "")}
            >
              Todos
            </button>
            {categorias.map(({ id, nome }) => (
              <button
                key={id}
                type="button"
                aria-pressed={categoria === id}
                onClick={() => atualizarFiltro("categoria", id)}
              >
                {nome}
              </button>
            ))}
          </div>
          <label className="catalogo-busca">
            <span className="sr-only">Buscar no catálogo</span>
            <input
              type="search"
              placeholder="Buscar no catálogo"
              value={busca}
              maxLength={120}
              onChange={(event) =>
                atualizarFiltro("busca", event.currentTarget.value)
              }
            />
          </label>
        </div>

        <p className="catalogo-resultado" role="status">
          {resultados.length === 1
            ? "1 opção encontrada"
            : `${resultados.length} opções encontradas`}
        </p>
        {resultados.length ? (
          <div className="bolos-grid" ref={galeria}>
            {visiveis.map((item) => (
              <CartaoProduto
                key={item.id}
                item={item}
                ampliar={({ id }) => setIdFoto(id)}
              />
            ))}
          </div>
        ) : (
          <div className="catalogo-vazio">
            <h3>Nenhum item encontrado</h3>
            <p>Experimente outro termo ou veja todas as opções.</p>
            <button
              type="button"
              className="button outline"
              onClick={() => setParametros({}, { preventScrollReset: true })}
            >
              Limpar filtros
            </button>
          </div>
        )}
        {visiveis.length < resultados.length && <div className="h-px" ref={fimDaGrade} aria-hidden="true" />}
      </section>

      {indiceFoto >= 0 && (
        <FotoAmpliada
          itens={resultados}
          indice={indiceFoto}
          selecionar={setIdFoto}
          fechar={() => setIdFoto(null)}
        />
      )}
    </>
  );
}
