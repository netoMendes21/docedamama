import type { ReactNode } from "react";
import { Link } from "react-router";
import { rotas } from "./caminhos";
import { marca } from "./conteudo";
import type { ItemCatalogo } from "./conteudo";
import { logo } from "./imagens";
import type { Imagem } from "./imagens";
import instagramIcone from "../assets/instagram-oficial-colorido.png";
import whatsappVerde from "../assets/whatsapp-oficial-verde.svg";
import whatsappBranco from "../assets/whatsapp-oficial-branco.svg";

export function LinkBotao({
  to,
  children,
  variante = "",
  seta = "direita",
}: {
  to: string;
  children: ReactNode;
  variante?: string;
  seta?: "direita" | "baixo";
}) {
  return (
    <Link className={`button ${variante}`} to={to}>
      {children}
      <span className={seta === "baixo" ? "seta seta-baixo" : "seta"} aria-hidden="true" />
    </Link>
  );
}

export function Foto({
  src,
  alt,
  className = "",
}: Imagem & { className?: string }) {
  return (
    <img
      className={`photo ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

export function Marca({ somenteLogo = false }: { somenteLogo?: boolean }) {
  return (
    <Link
      className="brand"
      to={rotas.inicio}
      aria-label={`${marca.nome}, início`}
    >
      <img src={logo} width={1080} height={1080} alt="" />
      {!somenteLogo && <span>{marca.nome}</span>}
    </Link>
  );
}

export function WhatsApp({
  children,
  produto,
  className = "button",
  icone = "branco",
}: {
  children?: ReactNode;
  produto?: string;
  className?: string;
  icone?: "branco" | "verde";
}) {
  const url = new URL(marca.whatsapp.url);
  const mensagem = produto
    ? `Olá! Tenho interesse neste item da Doces da Mamá: ${produto}.`
    : "Olá! Gostaria de saber mais sobre encomendas da Doces da Mamá.";
  url.searchParams.set("text", mensagem);
  const rotulo = produto
    ? `Consultar ${produto} pelo WhatsApp`
    : children
      ? undefined
      : "Falar pelo WhatsApp";

  return (
    <a
      className={className}
      href={url.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={rotulo}
    >
      <img
        className="icone-social"
        src={icone === "verde" ? whatsappVerde : whatsappBranco}
        alt=""
      />
      {children}
    </a>
  );
}

export function Instagram() {
  return (
    <a
      className="instagram-icone"
      href={marca.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram ${marca.instagram.perfil}`}
    >
      <img className="icone-social" src={instagramIcone} alt="" />
    </a>
  );
}

export function CartaoProduto({
  item,
  ampliar,
}: {
  item: ItemCatalogo;
  ampliar: (item: ItemCatalogo) => void;
}) {
  const { nome, descricao, foto } = item;

  return (
    <article className="bolo-card" data-card-id={item.id}>
      <button
        type="button"
        className="foto-produto"
        onClick={() => ampliar(item)}
        aria-label={`Ampliar foto de ${nome}`}
        aria-haspopup="dialog"
      >
        <Foto {...foto} />
      </button>
      <div className="bolo-card-texto">
        <h3>{nome}</h3>
        <p>{descricao}</p>
      </div>
    </article>
  );
}
