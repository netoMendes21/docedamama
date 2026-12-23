import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { rotas } from './caminhos';
import { Foto, LinkBotao, WhatsApp } from './componentes';
import { itensCatalogo, marca } from './conteudo';
import { Moldura } from './moldura';

/** Bolos da abertura: a página assume a cor do bolo escolhido. `foco` ajusta o recorte vertical. */
const opcoes = [
  { id: 'lacos', cor: '#f7b3c2', foco: '34%' },
  { id: 'azul-flores-rosa', cor: '#a5dbe2', foco: '62%' },
  { id: 'floral-40-anos', cor: '#fbcf7e', foco: '66%' },
  { id: 'floral', cor: '#c5d6a4', foco: '50%' },
  { id: 'cupcakes-florais-roxos', cor: '#d3b5e3', foco: '50%' },
].flatMap((opcao) => {
  const bolo = itensCatalogo.find(({ id }) => id === opcao.id);
  return bolo ? [{ ...opcao, bolo }] : [];
});

export function Hero() {
  const [escolhido, setEscolhido] = useState(0);
  const [carregarTodas, setCarregarTodas] = useState(false);
  const { bolo, cor } = opcoes[escolhido];

  // As outras fotos só entram depois da primeira, para não atrasar a abertura.
  useEffect(() => {
    const espera = window.setTimeout(() => setCarregarTodas(true), 1200);
    return () => window.clearTimeout(espera);
  }, []);

  return (
    <section className="hero toldo" style={{ '--cor': cor } as CSSProperties}>
      <div className="wrap hero-grade">
        <div className="hero-texto">
          <h1>Bolos decorados do jeitinho da sua festa</h1>
          <p>Feitos sob encomenda em {marca.localizacao}. {marca.slogan}.</p>
        </div>

        <div className="hero-bolo">
          <Moldura>
            {opcoes.map(({ id, foco, bolo: opcao }, indice) => (indice === escolhido || carregarTodas) && (
              <div key={id} className="hero-foto" data-ativa={indice === escolhido || undefined} aria-hidden={indice !== escolhido} style={{ '--foco': foco } as CSSProperties}>
                <Foto {...opcao.foto} sizes="(max-width: 48rem) 92vw, 40rem" prioridade />
              </div>
            ))}
          </Moldura>
          <Link className="hero-plaquinha" to={`${rotas.catalogo}?foto=${bolo.id}`}>{bolo.nome}</Link>
        </div>

        <div className="hero-acoes">
          <WhatsApp>Encomendar pelo WhatsApp</WhatsApp>
          <LinkBotao to={rotas.catalogo} variante="contorno">Ver o catálogo</LinkBotao>
        </div>

        <div className="hero-escolha" role="group" aria-label="Trocar o bolo em exibição">
          {opcoes.map(({ id, bolo: opcao }, indice) => (
            <button key={id} type="button" aria-pressed={indice === escolhido} aria-label={opcao.nome} onClick={() => setEscolhido(indice)}>
              <Foto src={opcao.foto.src} alt="" sizes="5rem" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
