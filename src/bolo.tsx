import { useRef } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { rotas } from './caminhos';
import { CartaoBolo, Foto, Icone, Setas, WhatsApp } from './componentes';
import { categorias, itensCatalogo, marca } from './conteudo';

/** Distância mínima, em pixels, para o dedo passar de um bolo para o outro. */
const arrasteMinimo = 45;

/** Página de um bolo: foto, descrição, pedido e outros da mesma ocasião. */
export function Bolo() {
  const { id } = useParams();
  const navegar = useNavigate();
  const toque = useRef<{ x: number; y: number } | null>(null);
  const item = itensCatalogo.find((bolo) => bolo.id === id);
  const categoria = categorias.find((opcao) => opcao.id === item?.categoria);
  if (!item || !categoria) return <Navigate replace to={rotas.catalogo} />;

  const vizinhos = itensCatalogo.filter((bolo) => bolo.categoria === item.categoria);
  const indice = vizinhos.indexOf(item);
  const outros = [...vizinhos.slice(indice + 1), ...vizinhos.slice(0, indice)].slice(0, 4);

  // Troca de bolo sem empilhar páginas: o "voltar" do celular leva direto ao catálogo.
  function passar(direcao: number) {
    const destino = vizinhos[(indice + direcao + vizinhos.length) % vizinhos.length];
    void navegar(`${rotas.catalogo}/${destino.id}`, { replace: true, preventScrollReset: true });
  }

  return (
    <>
      <title>{`${item.nome} | ${marca.nome}`}</title>
      <meta name="description" content={item.descricao} />
      <div className="wrap bolo">
        <nav className="trilha" aria-label="Você está em">
          <Link to={rotas.catalogo}>Catálogo</Link>
          <Icone d="M9 5l7 7-7 7" />
          <Link to={`${rotas.catalogo}?categoria=${categoria.id}`}>{categoria.nome}</Link>
        </nav>
        <div
          className="bolo-foto"
          onTouchStart={({ touches }) => { toque.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null; }}
          onTouchEnd={({ changedTouches }) => {
            const fim = changedTouches[0];
            if (!toque.current) return;
            const x = fim.clientX - toque.current.x;
            const y = fim.clientY - toque.current.y;
            toque.current = null;
            if (Math.abs(x) > arrasteMinimo && Math.abs(x) > Math.abs(y) * 1.5) passar(x < 0 ? 1 : -1);
          }}
        >
          <Foto key={item.id} {...item.foto} sizes="(max-width: 48rem) 92vw, 36rem" prioridade />
          {vizinhos.length > 1 && <Setas rotulo="bolo" passar={passar} />}
        </div>
        <div className="bolo-dados" aria-live="polite">
          <h1>{item.nome}</h1>
          <p>{item.descricao}</p>
          <dl className="ficha">
            <div><dt>Ocasião</dt><dd>{categoria.nome}</dd></div>
            <div><dt>Dá para mudar</dt><dd>Cores, nome e tema</dd></div>
            <div><dt>Sabores e valores</dt><dd>Combinados na conversa</dd></div>
          </dl>
          <div className="bolo-acoes"><WhatsApp produto={item}>Quero um assim</WhatsApp></div>
        </div>
      </div>
      {outros.length > 0 && (
        <section className="wrap outros" aria-labelledby="outros-titulo">
          <h2 id="outros-titulo">Outros <span className="letra">parecidos</span></h2>
          <div className="grade">{outros.map((bolo) => <CartaoBolo key={bolo.id} item={bolo} />)}</div>
        </section>
      )}
    </>
  );
}
