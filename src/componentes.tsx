import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import instagramIcone from '../assets/instagram-app.svg';
import whatsappBranco from '../assets/whatsapp-oficial-branco.svg';
import whatsappVerde from '../assets/whatsapp-oficial-verde.svg';
import { rotas } from './caminhos';
import { categorias, marca } from './conteudo';
import type { ItemCatalogo } from './conteudo';
import { logo, srcSetDaFoto } from './imagens';
import type { Imagem } from './imagens';

export function Icone({ d }: { d: string }) {
  return <svg className="icone" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}

/** Par de setas para passar fotos. */
export function Setas({ rotulo, passar }: { rotulo: string; passar: (direcao: number) => void }) {
  return (
    <div className="setas" role="group" aria-label={`Passar ${rotulo}`}>
      <button type="button" aria-label="Anterior" onClick={() => passar(-1)}><Icone d="M15 5l-7 7 7 7" /></button>
      <button type="button" aria-label="Próximo" onClick={() => passar(1)}><Icone d="M9 5l7 7-7 7" /></button>
    </div>
  );
}

export function LinkBotao({ to, children, variante = '' }: { to: string; children: ReactNode; variante?: string }) {
  return <Link className={`botao ${variante}`} to={to}>{children}</Link>;
}

export function Foto({ src, alt, sizes, prioridade = false, ampla = false, className, aoCarregar }: Imagem & {
  sizes: string;
  prioridade?: boolean;
  /** Inclui a versão de 1440px, para fotos que ocupam boa parte da tela. */
  ampla?: boolean;
  className?: string;
  aoCarregar?: () => void;
}) {
  return (
    <img
      className={className}
      sizes={sizes}
      srcSet={srcSetDaFoto(src, ampla)}
      src={src}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : undefined}
      decoding={prioridade ? 'sync' : 'async'}
      onLoad={aoCarregar}
    />
  );
}

export function Marca({ aoClicar }: { aoClicar?: () => void }) {
  return (
    <Link className="marca" to={rotas.inicio} onClick={aoClicar} aria-label={`${marca.nome}, início`}>
      <img src={logo} width={418} height={420} alt="" />
      <span>{marca.nome}</span>
    </Link>
  );
}

function linkDoBolo(id: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return new URL(`${base}${rotas.catalogo}/${id}`, window.location.origin).href;
}

/** A mensagem já sai pronta. Com `produto`, leva o nome e o link do modelo em que a pessoa tocou. */
export function WhatsApp({ children, produto, mensagem = 'Olá! Vim pelo site e queria saber mais sobre as encomendas.', verde = false, className = 'botao' }: {
  children?: ReactNode;
  produto?: Pick<ItemCatalogo, 'id' | 'nome'>;
  mensagem?: string;
  /** Ícone verde, para botões de fundo claro. */
  verde?: boolean;
  className?: string;
}) {
  const url = new URL(marca.whatsapp.url);
  url.searchParams.set('text', produto
    ? `Olá! Vim pelo catálogo e quero um assim:\n*${produto.nome}*\n${linkDoBolo(produto.id)}`
    : mensagem);

  return (
    <a
      className={className}
      href={url.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={children ? undefined : 'Falar pelo WhatsApp'}
    >
      <img className="icone-social" src={verde ? whatsappVerde : whatsappBranco} alt="" />
      {children}
    </a>
  );
}

export function Instagram() {
  return (
    <a
      className="instagram-perfil"
      href={marca.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram ${marca.instagram.perfil}`}
    >
      <img className="icone-social" src={instagramIcone} alt="" />
      {marca.instagram.perfil}
    </a>
  );
}

/** `etiqueta` mostra a ocasião sobre a foto, para listas que misturam ocasiões. */
export function CartaoBolo({ item, etiqueta = false }: { item: ItemCatalogo; etiqueta?: boolean }) {
  return (
    <Link className="cartao" to={`${rotas.catalogo}/${item.id}`}>
      <span className="cartao-foto" style={{ '--altura': `${item.altura ?? 58}%` } as CSSProperties}>
        <Foto src={item.foto.src} alt="" sizes="(max-width: 48rem) 46vw, (max-width: 70rem) 30vw, 24rem" />
        {etiqueta && <span className="cartao-etiqueta vidro">{categorias.find(({ id }) => id === item.categoria)?.curto}</span>}
      </span>
      <span className="cartao-texto">
        <span className="cartao-nome">{item.nome}</span>
        <span className="cartao-descricao">{item.descricao}</span>
      </span>
    </Link>
  );
}
