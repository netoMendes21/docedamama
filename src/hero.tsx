import { rotas } from './caminhos';
import { Foto, LinkBotao } from './componentes';
import { fotos } from './imagens';

/**
 * Foto na tela toda, com o texto solto por cima.
 * Para trocar a foto (`abertura`, em imagens.ts), prefira uma em pé, de fundo escuro e liso, com o bolo na metade de baixo.
 */
export function Hero() {
  return (
    <section className="hero">
      {/* A parede da própria foto, esticada e desfocada, continua o cenário até as bordas da tela. */}
      <div className="hero-fundo" aria-hidden="true"><Foto src={fotos.abertura.src} alt="" sizes="240px" prioridade /></div>
      <div className="hero-foto"><Foto {...fotos.abertura} ampla sizes="(max-width: 48rem) 100vw, 62vw" prioridade /></div>
      <div className="wrap hero-texto">
        <h1>Bolos decorados <span className="letra">do jeitinho da sua festa</span></h1>
        <p>Escolha um modelo no catálogo e mude a cor, o nome e o tema.</p>
        <LinkBotao to={rotas.catalogo}>Ver o catálogo</LinkBotao>
      </div>
    </section>
  );
}
