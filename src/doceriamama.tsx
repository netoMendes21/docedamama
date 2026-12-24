import { Link, Outlet, ScrollRestoration } from 'react-router';
import { Cabecalho } from './cabecalho';
import { rotas } from './caminhos';
import { CartaoBolo, Foto, Icone, LinkBotao, Marca, WhatsApp } from './componentes';
import { categorias, itensCatalogo, marca } from './conteudo';
import { Hero } from './hero';
import { Ocasioes } from './ocasioes';
import { QuemFaz } from './quem-faz';
import { useEntradaVertical } from './use-entrada-vertical';
import { WhatsAppFlutuante } from './whatsapp-flutuante';

const destaques = itensCatalogo
  .filter(({ destaque }) => destaque !== undefined)
  .sort((a, b) => (a.destaque ?? 0) - (b.destaque ?? 0));

const fotoContato = itensCatalogo.find(({ id }) => id === 'flores-rosa-relevo')?.foto;

const frases = [marca.slogan, 'Feito sob encomenda', 'Sua ideia vira bolo', 'Do primeiro mês aos 50 anos'];

/** Faixa que corre devagar. A segunda cópia existe só para emendar o movimento. */
function Faixa() {
  return (
    <div className="faixa letra">
      {[false, true].map((copia) => (
        <ul key={String(copia)} aria-hidden={copia || undefined}>
          {[...frases, ...frases].map((frase, indice) => <li key={indice} aria-hidden={indice >= frases.length || undefined}>{frase}</li>)}
        </ul>
      ))}
    </div>
  );
}

function Destaques() {
  const grade = useEntradaVertical<HTMLDivElement>();

  return (
    <section className="wrap secao" id="trabalhos" aria-labelledby="trabalhos-titulo">
      <div className="secao-topo">
        <h2 id="trabalhos-titulo">Bolos que já <span className="letra">saíram daqui</span></h2>
        <Link className="ver-todos" to={rotas.catalogo}>Ver os {itensCatalogo.length} modelos<Icone d="M5 12h14M13 6l6 6-6 6" /></Link>
      </div>
      <div className="grade grade-destaques" ref={grade}>
        {destaques.map((item) => <CartaoBolo key={item.id} item={item} etiqueta />)}
      </div>
      <LinkBotao to={rotas.catalogo} variante="contorno secao-botao">Ver o catálogo completo</LinkBotao>
    </section>
  );
}

function ComoPedir() {
  return (
    <section className="wrap secao" id="como-pedir" aria-labelledby="como-pedir-titulo">
      <div className="secao-topo">
        <h2 id="como-pedir-titulo">Como pedir <span className="letra">o seu</span></h2>
      </div>
      <ol className="passos">
        <li><h3>Escolha uma ideia</h3><p>Veja o catálogo ou separe uma foto de referência.</p></li>
        <li><h3>Chame no WhatsApp</h3><p>Mande a data da festa e o tema.</p></li>
        <li><h3>Combine os detalhes</h3><p>Sabores, disponibilidade e valores a gente acerta na conversa.</p></li>
      </ol>
    </section>
  );
}

function Contato() {
  return (
    <section className="wrap contato" id="contato" aria-labelledby="contato-titulo">
      {fotoContato && <Foto src={fotoContato.src} alt="" ampla sizes="(max-width: 48rem) 92vw, 76rem" />}
      <div className="contato-cartao vidro">
        <h2 id="contato-titulo">Já sabe qual vai <span className="letra">ser o seu?</span></h2>
        <p>Estamos em {marca.localizacao}.</p>
        <WhatsApp>Pedir pelo WhatsApp</WhatsApp>
      </div>
    </section>
  );
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap rodape-colunas">
        <div className="rodape-marca">
          <Marca />
          <p>{marca.slogan}.</p>
        </div>
        <nav aria-labelledby="rodape-catalogo">
          <h3 id="rodape-catalogo">Catálogo</h3>
          <ul>
            {categorias.map(({ id, nome }) => <li key={id}><Link to={`${rotas.catalogo}?categoria=${id}`}>{nome}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h3>Fale com a gente</h3>
          <ul>
            <li><a href={marca.whatsapp.url} target="_blank" rel="noopener noreferrer">WhatsApp {marca.whatsapp.numero}</a></li>
            <li><a href={marca.instagram.url} target="_blank" rel="noopener noreferrer">Instagram {marca.instagram.perfil}</a></li>
            <li>{marca.localizacao}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function LandingMama() {
  return (
    <>
      <Hero />
      <Faixa />
      <Destaques />
      <QuemFaz />
      <Ocasioes />
      <ComoPedir />
      <Contato />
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
      <WhatsAppFlutuante />
      <ScrollRestoration getKey={({ key, pathname }) => (key === 'default' ? pathname : key)} />
    </div>
  );
}
