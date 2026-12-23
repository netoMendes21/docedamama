import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router';
import boneca from '../assets/maysinha.webp';
import { rotas } from './caminhos';
import { CartaoBolo, Foto, Instagram, LinkBotao, Marca, WhatsApp } from './componentes';
import { categorias, itensCatalogo, marca } from './conteudo';
import { FotoAmpliada } from './foto-ampliada';
import { Hero } from './hero';
import { Maysinha } from './maysinha';
import { useEntradaLateral } from './use-entrada-lateral';

const destaques = itensCatalogo
  .filter(({ destaque }) => destaque !== undefined)
  .sort((a, b) => (a.destaque ?? 0) - (b.destaque ?? 0));

const ocasioes = categorias.map((categoria) => {
  const itens = itensCatalogo.filter((item) => item.categoria === categoria.id);
  return { ...categoria, total: itens.length, amostras: itens.slice(0, 4) };
});

/** Bolinho da Maysinha: massa de chocolate, cobertura rosa e cereja. */
function IconeBolo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="21" rx="11.5" ry="2" fill="#a5dbe2" />
      <path d="M3.5 10h17v9c0 1.4-17 1.4-17 0z" fill="#42200f" stroke="#fff3e6" strokeWidth=".8" />
      <path d="M3 9.5c0-3.5 18-3.5 18 0v3.2c0 2-3 2-3 0 0 2.6-3 2.6-3 .3 0 2.3-3 2.3-3 0 0 2.6-3 2.6-3 0 0 2-3 2-3-.3 0 1.8-3 1.8-3 0z" fill="#f7b3c2" />
      <circle cx="12" cy="5" r="2.7" fill="#b8142f" />
      <circle cx="11.2" cy="4.2" r=".7" fill="#fff" />
    </svg>
  );
}

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="wrap cabecalho-linha">
        <Marca />
        <nav aria-label="Principal">
          <NavLink className="cabecalho-link" to={rotas.catalogo}><IconeBolo />Catálogo</NavLink>
          <Instagram />
        </nav>
      </div>
    </header>
  );
}

function Ocasioes() {
  return (
    <section className="ocasioes" aria-labelledby="ocasioes-titulo">
      <div className="wrap">
        <h2 id="ocasioes-titulo">Qual é a festa?</h2>
        <ul>
          {ocasioes.map(({ id, nome, cor, total, amostras }) => (
            <li key={id} style={{ '--cor': cor } as CSSProperties}>
              <Link to={`${rotas.catalogo}?categoria=${id}`}>
                <span className="ocasiao-nome">{nome}</span>
                <span className="ocasiao-total">{total} {total === 1 ? 'opção' : 'opções'}</span>
                <span className="ocasiao-fotos" aria-hidden="true">
                  {amostras.map(({ id: item, foto }) => <Foto key={item} src={foto.src} alt="" sizes="7rem" />)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Trabalhos() {
  const [idFoto, setIdFoto] = useState<string | null>(null);
  const mosaico = useEntradaLateral<HTMLDivElement>();
  const indiceFoto = destaques.findIndex(({ id }) => id === idFoto);

  return (
    <section className="trabalhos" aria-labelledby="trabalhos-titulo">
      <div className="wrap">
        <div className="trabalhos-topo">
          <h2 id="trabalhos-titulo">Já saíram daqui</h2>
          <p>Todas as fotos são de encomendas feitas pela Mamá. Toque em um bolo para ver de perto.</p>
        </div>
        <div className="mosaico" ref={mosaico}>
          {destaques.map((item) => {
            const grande = item.destaque === 1 || item.destaque === 8;
            return (
              <CartaoBolo
                key={item.id}
                item={item}
                ampliar={setIdFoto}
                className={grande ? 'cartao-grande' : ''}
                sizes={grande ? '(max-width: 48rem) 92vw, 37rem' : '(max-width: 48rem) 46vw, 18rem'}
              />
            );
          })}
        </div>
        <LinkBotao to={rotas.catalogo} variante="contorno">Ver os {itensCatalogo.length} bolos e doces</LinkBotao>
      </div>
      {indiceFoto >= 0 && (
        <FotoAmpliada itens={destaques} indice={indiceFoto} selecionar={setIdFoto} fechar={() => setIdFoto(null)} />
      )}
    </section>
  );
}

function Rodape() {
  return (
    <footer className="rodape" id="contato">
      <div className="wrap rodape-convite">
        <img className="rodape-boneca" src={boneca} width={702} height={760} alt="Maysinha, a bonequinha da Doces da Mamá, segurando um bolo" loading="lazy" />
        <div>
          <h2>Já sabe qual vai ser o seu?</h2>
          <p>
            Mande a data da festa, o tema e, se tiver, uma foto de referência.
            Sabores, disponibilidade e valores a gente combina na conversa.
          </p>
          <WhatsApp>Chamar no WhatsApp</WhatsApp>
        </div>
      </div>
      <div className="rodape-base">
        <div className="wrap">
          <span>{marca.nome}, {marca.localizacao}</span>
          <span>WhatsApp {marca.whatsapp.numero}</span>
          <Instagram comPerfil />
        </div>
      </div>
    </footer>
  );
}

export function LandingMama() {
  return (
    <>
      <Hero />
      <Ocasioes />
      <Trabalhos />
    </>
  );
}

export function LayoutMama() {
  return (
    <div className="doceria-mama">
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}><Outlet /></main>
      <Rodape />
      <Maysinha />
      <ScrollRestoration getKey={({ key, pathname }) => (key === 'default' ? pathname : key)} />
    </div>
  );
}
