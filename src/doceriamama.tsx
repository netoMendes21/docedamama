import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, ScrollRestoration } from 'react-router';
import { rotas } from './caminhos';
import { BolosEmDestaque } from './bolos-em-destaque';
import { Instagram, LinkBotao, Marca, WhatsApp } from './componentes';
import { marca } from './conteudo';
import { fotos } from './imagens';
import { Maysinha } from './maysinha';
import { TextoLiquido } from './texto-liquido';

function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);
  const cabecalho = useRef<HTMLElement>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuAberto) return;

    function fecharAoTocarFora(evento: PointerEvent) {
      if (evento.target instanceof Node && !cabecalho.current?.contains(evento.target)) {
        setMenuAberto(false);
      }
    }

    document.addEventListener('pointerdown', fecharAoTocarFora);
    return () => document.removeEventListener('pointerdown', fecharAoTocarFora);
  }, [menuAberto]);

  return (
    <header
      className="mama-header"
      ref={cabecalho}
      onBlur={(evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget)) setMenuAberto(false);
      }}
      onKeyDown={(evento) => {
        if (evento.key !== 'Escape' || !menuAberto) return;

        setMenuAberto(false);
        botaoMenu.current?.focus();
      }}
    >
      <div className="wrap mama-header-inner">
        <Marca />
        <button
          className="mama-menu-botao"
          type="button"
          ref={botaoMenu}
          aria-controls="mama-menu"
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span className="mama-menu-icone" aria-hidden="true" />
          Menu
        </button>
        <nav id="mama-menu" className="mama-nav" aria-label="Principal" data-aberto={menuAberto} onClick={() => setMenuAberto(false)}>
          <NavLink className="mama-catalogo-link" to={rotas.catalogo}>
            <span className="mama-catalogo-cereja" aria-hidden="true" />
            Catálogo
          </NavLink>
          <Instagram />
        </nav>
      </div>
    </header>
  );
}

function Rodape() {
  return (
    <footer className="mama-footer" id="contato">
      <Marca somenteLogo />
    </footer>
  );
}

export function LandingMama() {
  return (
    <>
      <section className="mama-capa">
        <div className="wrap mama-capa-grid">
          <div className="mama-capa-texto">
            <h1>Bolos de festa feitos sob encomenda, com <em className="capa-amor">amor</em> em cada detalhe</h1>
            <p>“{marca.slogan}.” Bolos decorados para aniversários, mesversários, batizados e celebrações especiais.</p>
            <div className="actions">
              <WhatsApp>Pedir pelo WhatsApp</WhatsApp>
              <LinkBotao to={rotas.catalogo} variante="outline">Ver catálogo</LinkBotao>
            </div>
          </div>
          <div className="mama-capa-moldura">
            <img className="mama-capa-foto" {...fotos.capa} width={1440} height={1919} fetchPriority="high" />
          </div>
        </div>
      </section>

      <div className="transicao-trabalho">
        <div className="wrap">
          <TextoLiquido inicio="Dê uma olhada" destaque="nos nossos trabalhos" id="nosso-trabalho-titulo" />
        </div>
      </div>

      <section className="wrap section" id="bolos-decorados" aria-labelledby="nosso-trabalho-titulo">
        <div className="section-heading">
          <p>Escolha um modelo ou envie uma referência para a sua festa.</p>
        </div>
        <BolosEmDestaque />
        <div className="actions justify-center">
          <LinkBotao to={`${rotas.catalogo}?categoria=bolos-decorados#produtos`} variante="mais-bolos" seta="baixo">Ver mais</LinkBotao>
        </div>
      </section>
    </>
  );
}

export function LayoutMama() {
  return (
    <div className="doceria-mama">
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}><Outlet /></main>
      <Rodape />
      <Maysinha />
      <ScrollRestoration />
    </div>
  );
}
