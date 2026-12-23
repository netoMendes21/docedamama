import { useEffect, useMemo, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router';
import { rotas } from './caminhos';
import { CartaoBolo, Icone } from './componentes';
import { categorias, corDoCatalogo, itensCatalogo } from './conteudo';
import { FotoAmpliada } from './foto-ampliada';

/** Filtros usados em links antigos do site. */
const categoriasAntigas: Record<string, string> = { brownies: 'doces', cupcakes: 'doces' };

const totais = new Map(categorias.map(({ id }) => [id, itensCatalogo.filter((item) => item.categoria === id).length]));

function normalizarBusca(texto: string) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR').trim();
}

export function Catalogo() {
  const [parametros, setParametros] = useSearchParams();
  const filtro = parametros.get('categoria') ?? '';
  const categoria = categorias.find(({ id }) => id === (categoriasAntigas[filtro] ?? filtro));
  const busca = parametros.get('busca') ?? '';
  const idFoto = parametros.get('foto');
  const faixa = useRef<HTMLDivElement>(null);

  // No celular a faixa de ocasiões corre de lado: mantém a escolhida à vista.
  useEffect(() => {
    const ativa = faixa.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!faixa.current || !ativa) return;

    faixa.current.scrollLeft = ativa.offsetLeft - (faixa.current.clientWidth - ativa.offsetWidth) / 2;
  }, [categoria]);

  const resultados = useMemo(() => {
    const termos = normalizarBusca(busca).split(/\s+/).filter(Boolean);
    return itensCatalogo.filter((item) => {
      if (categoria && item.categoria !== categoria.id) return false;
      const tipo = categorias.find(({ id }) => id === item.categoria)?.nome;
      const texto = normalizarBusca(`${item.nome} ${item.descricao} ${item.foto.alt} ${tipo}`);
      return termos.every((termo) => texto.includes(termo));
    });
  }, [busca, categoria]);

  const itensFoto = resultados.some(({ id }) => id === idFoto) ? resultados : itensCatalogo;
  const indiceFoto = itensFoto.findIndex(({ id }) => id === idFoto);

  function atualizar(chave: 'categoria' | 'busca' | 'foto', valor: string) {
    const proximos = new URLSearchParams(parametros);
    if (valor) proximos.set(chave, valor);
    else proximos.delete(chave);
    setParametros(proximos, { replace: chave !== 'categoria', preventScrollReset: true });
  }

  return (
    <>
      <section className="abertura toldo" style={{ '--cor': categoria?.cor ?? corDoCatalogo } as CSSProperties}>
        <div className="wrap">
          <Link className="voltar" to={rotas.inicio}><Icone d="M15 5l-7 7 7 7" />Voltar ao início</Link>
          <div className="abertura-topo">
            <div>
              <h1>{categoria?.nome ?? 'Catálogo'}</h1>
              <p>Toque em uma foto para ver de perto e pedir um parecido.</p>
            </div>
            <label className="filtros-busca">
              <span className="sr-only">Buscar no catálogo</span>
              <input
                type="search"
                placeholder="Buscar: flores, boteco, safári"
                value={busca}
                maxLength={120}
                onChange={(event) => atualizar('busca', event.currentTarget.value)}
              />
            </label>
          </div>
          <div className="filtros-categorias" ref={faixa} role="group" aria-label="Filtrar por ocasião">
            <button type="button" aria-pressed={!categoria} onClick={() => atualizar('categoria', '')}>
              Todos <small>{itensCatalogo.length}</small>
            </button>
            {categorias.map(({ id, nome }) => (
              <button key={id} type="button" aria-pressed={categoria?.id === id} onClick={() => atualizar('categoria', id)}>
                {nome} <small>{totais.get(id)}</small>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap galeria" id="produtos" aria-labelledby="produtos-titulo">
        <h2 id="produtos-titulo" className="sr-only">Bolos e doces</h2>
        <p className={busca ? 'galeria-resultado' : 'sr-only'} role="status">
          {resultados.length === 1 ? '1 opção encontrada' : `${resultados.length} opções encontradas`}
        </p>
        {resultados.length ? (
          <div className="grade">
            {resultados.map((item) => (
              <CartaoBolo
                key={item.id}
                item={item}
                ampliar={(id) => atualizar('foto', id)}
                sizes="(max-width: 48rem) 46vw, (max-width: 70rem) 30vw, 18rem"
              />
            ))}
          </div>
        ) : (
          <div className="galeria-vazia">
            <h3>Não achamos esse por aqui</h3>
            <p>Tente outra palavra ou veja todas as opções. Se tiver uma foto de referência, mande pelo WhatsApp.</p>
            <button type="button" className="botao contorno" onClick={() => setParametros({}, { preventScrollReset: true })}>Limpar busca</button>
          </div>
        )}
      </section>

      {indiceFoto >= 0 && (
        <FotoAmpliada itens={itensFoto} indice={indiceFoto} selecionar={(id) => atualizar('foto', id)} fechar={() => atualizar('foto', '')} />
      )}
    </>
  );
}
