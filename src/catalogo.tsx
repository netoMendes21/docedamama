import { useMemo, useRef } from 'react';
import { Navigate, useSearchParams } from 'react-router';
import { rotas } from './caminhos';
import { Icone, WhatsApp } from './componentes';
import { categorias, itensCatalogo } from './conteudo';
import { Abas, Galeria } from './galeria';

const abas = [{ id: '', nome: 'Todos' }, ...categorias.map(({ id, curto }) => ({ id, nome: curto }))];

/** Filtros usados em links antigos do site. */
const categoriasAntigas: Record<string, string> = { brownies: 'doces', cupcakes: 'doces' };

function normalizarBusca(texto: string) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR').trim();
}

export function Catalogo() {
  const [parametros, setParametros] = useSearchParams();
  const lista = useRef<HTMLDivElement>(null);
  const filtro = parametros.get('categoria') ?? '';
  const categoria = categorias.find(({ id }) => id === (categoriasAntigas[filtro] ?? filtro));
  const busca = parametros.get('busca') ?? '';
  const idFoto = parametros.get('foto');

  const itens = useMemo(() => {
    const termos = normalizarBusca(busca).split(/\s+/).filter(Boolean);
    return itensCatalogo.filter((item) => {
      if (categoria && item.categoria !== categoria.id) return false;
      const tipo = categorias.find(({ id }) => id === item.categoria)?.nome;
      const texto = normalizarBusca(`${item.nome} ${item.descricao} ${item.foto.alt} ${tipo}`);
      return termos.every((termo) => texto.includes(termo));
    });
  }, [busca, categoria]);

  // Links antigos, já enviados por WhatsApp, abriam a foto por `?foto=`.
  if (idFoto) return <Navigate replace to={`${rotas.catalogo}/${idFoto}`} />;

  function atualizar(chave: 'categoria' | 'busca', valor: string) {
    const proximos = new URLSearchParams(parametros);
    if (valor) proximos.set(chave, valor);
    else proximos.delete(chave);
    setParametros(proximos, { replace: true, preventScrollReset: true });
  }

  function filtrar(id: string) {
    atualizar('categoria', id);
    // Quem já desceu a página volta para o começo da nova lista.
    if (lista.current && lista.current.getBoundingClientRect().top < 0) lista.current.scrollIntoView({ behavior: 'instant' });
  }

  return (
    <>
      <div className="wrap catalogo-abertura">
        <h1>Nosso <span className="letra">catálogo</span></h1>
        <p>Todos os bolos podem mudar de cor, nome e tema. Toque em um para ver de perto e pedir.</p>
        <form className="busca" role="search" onSubmit={(evento) => { evento.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); }}>
          <Icone d="M20 20l-4.2-4.2M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
          <input
            type="search"
            enterKeyHint="search"
            aria-label="Buscar no catálogo"
            placeholder="Busque um tema ou bolo"
            value={busca}
            maxLength={120}
            onChange={(evento) => atualizar('busca', evento.currentTarget.value)}
          />
        </form>
      </div>
      <div className="wrap catalogo-lista" ref={lista}>
        <Abas abas={abas} ativa={categoria?.id ?? ''} aoEscolher={filtrar} />
        <p className="sr-only" role="status">{itens.length === 1 ? '1 modelo' : `${itens.length} modelos`}</p>
        {itens.length ? <Galeria itens={itens} chave={categoria?.id ?? 'todos'} /> : (
          <div className="catalogo-vazio">
            <h2>Não achamos esse por aqui</h2>
            <p>Tente outra palavra ou pergunte à gente. Se tiver uma foto de referência, pode mandar.</p>
            <div className="catalogo-vazio-acoes">
              <WhatsApp mensagem={`Olá! Procurei por *${busca.trim()}* no catálogo e não achei. Vocês fazem?`}>Perguntar pelo WhatsApp</WhatsApp>
              <button type="button" className="botao contorno" onClick={() => setParametros({}, { replace: true, preventScrollReset: true })}>Limpar busca</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
