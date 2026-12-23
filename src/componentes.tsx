import type { ReactNode } from 'react';
import { Link } from 'react-router';
import instagramIcone from '../assets/instagram-app.svg';
import whatsappBranco from '../assets/whatsapp-oficial-branco.svg';
import { rotas } from './caminhos';
import { marca } from './conteudo';
import type { ItemCatalogo } from './conteudo';
import { logo, srcSetDaFoto } from './imagens';
import type { Imagem } from './imagens';

export function Icone({ d }: { d: string }) {
  return <svg className="icone" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
}

export function LinkBotao({ to, children, variante = '' }: { to: string; children: ReactNode; variante?: string }) {
  return <Link className={`botao ${variante}`} to={to}>{children}</Link>;
}

export function Foto({ src, alt, sizes, prioridade = false, className }: Imagem & {
  sizes: string;
  prioridade?: boolean;
  className?: string;
}) {
  return (
    <img
      className={className}
      sizes={sizes}
      srcSet={srcSetDaFoto(src)}
      src={src}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : undefined}
      decoding="async"
    />
  );
}

export function Marca() {
  return (
    <Link className="marca" to={rotas.inicio} aria-label={`${marca.nome}, início`}>
      <img src={logo} width={418} height={420} alt="" />
      <span>{marca.nome}</span>
    </Link>
  );
}

function linkDaFoto(id: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const url = new URL(`${base}${rotas.catalogo}`, window.location.origin);
  url.searchParams.set('foto', id);
  return url.href;
}

export function WhatsApp({ children, produto, className = 'botao' }: {
  children?: ReactNode;
  produto?: Pick<ItemCatalogo, 'id' | 'nome'>;
  className?: string;
}) {
  const url = new URL(marca.whatsapp.url);
  url.searchParams.set('text', produto
    ? `Olá! Vi este item no catálogo da Doces da Mamá e queria saber mais: ${produto.nome}\n${linkDaFoto(produto.id)}`
    : 'Olá! Gostaria de saber mais sobre encomendas da Doces da Mamá.');

  return (
    <a
      className={className}
      href={url.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={children ? undefined : 'Falar pelo WhatsApp'}
    >
      <img className="icone-social" src={whatsappBranco} alt="" />
      {children}
    </a>
  );
}

export function Instagram({ comPerfil = false }: { comPerfil?: boolean }) {
  return (
    <a
      className={comPerfil ? 'instagram-perfil' : 'instagram-icone'}
      href={marca.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram ${marca.instagram.perfil}`}
    >
      <img className="icone-social" src={instagramIcone} alt="" />
      {comPerfil && marca.instagram.perfil}
    </a>
  );
}

export function CartaoBolo({ item, ampliar, sizes, className = '' }: {
  item: ItemCatalogo;
  ampliar: (id: string) => void;
  sizes: string;
  className?: string;
}) {
  return (
    <button type="button" className={`cartao ${className}`} aria-haspopup="dialog" onClick={() => ampliar(item.id)}>
      <span className="cartao-foto"><Foto {...item.foto} sizes={sizes} /></span>
      <span className="cartao-nome">{item.nome}</span>
    </button>
  );
}
