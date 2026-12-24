import abertura from '../assets/00-abertura-bolo-peonias.jpg';
import capa from '../assets/01-hero-bolo-branco-cerejas.jpg';
import floral from '../assets/02-card-floral-orquideas.jpg';
import aniversario from '../assets/03-card-masculino.jpg';
import infantil from '../assets/04-card-infantil-scooby.jpg';
import mesversario from '../assets/05-card-mesversario-girafa.jpg';
import batizado from '../assets/06-card-batizado.jpg';
import bailarina from '../assets/07-galeria-bailarina.jpg';
import vintage from '../assets/08-sobre-vintage-retangular.jpg';
import brownies from '../assets/09-doces-brownie.jpg';
import encomenda from '../assets/10-cta-rosa-cerejas-lacos.jpg';
export { default as logo } from '../assets/logo-recortada.webp';

export type Imagem = { src: string; alt: string };

export const fotos = {
  /** Ilustrativa, do Unsplash: não é um bolo da casa e por isso não entra no catálogo. */
  abertura: { src: abertura, alt: 'Bolo rosê coberto com suspiros, mirtilos e peônias' },
  capa: { src: capa, alt: 'Bolo branco com confeitos delicados e cerejas frescas' },
  floral: { src: floral, alt: 'Bolo verde e branco decorado com orquídeas brancas' },
  aniversario: { src: aniversario, alt: 'Bolo de aniversário branco e verde com letras douradas' },
  infantil: { src: infantil, alt: 'Bolo infantil azul com decoração temática do Scooby-Doo' },
  mesversario: { src: mesversario, alt: 'Bolo de mesversário com uma girafa e folhas verdes' },
  batizado: { src: batizado, alt: 'Bolo branco de batizado com flores e topo de pomba' },
  bailarina: { src: bailarina, alt: 'Bolo rosa de aniversário com uma bailarina no topo' },
  vintage: { src: vintage, alt: 'Bolo retangular com acabamento vintage em creme e flores' },
  brownies: { src: brownies, alt: 'Brownies de chocolate cortados em quadrados' },
  encomenda: { src: encomenda, alt: 'Bolo rosa decorado com cerejas e laços vermelhos' },
} satisfies Record<string, Imagem>;

const originais = import.meta.glob<string>(['../assets/{0,1,Captura}*.{jpg,png}', '../assets/bolos/**/*.{jpg,png}'], { eager: true, import: 'default' });
const reduzidas = import.meta.glob<string>(['../assets/{0,1,Captura}*.{jpg,png}', '../assets/bolos/**/*.{jpg,png}'], {
  eager: true,
  query: { w: '240;480;960', format: 'webp', quality: '78', as: 'srcset' },
  import: 'default',
});

const versoes = new Map(Object.entries(originais).map(([caminho, src]) => [src, reduzidas[caminho]]));

/** Fotos da abertura e do contato, que ocupam boa parte da tela, ganham também uma versão maior. */
const amplas = import.meta.glob<string>([
  '../assets/00-*.jpg',
  '../assets/bolos/01-adulto-feminino-floral/11-*.jpg',
], { eager: true, query: { w: '1440', format: 'webp', quality: '78', as: 'srcset' }, import: 'default' });

const versoesAmplas = new Map(Object.entries(amplas).map(([caminho, srcSet]) => [originais[caminho], srcSet]));

/** Versões menores em WebP, geradas pelo Vite a partir da foto original. */
export function srcSetDaFoto(src: string, ampla = false) {
  return [versoes.get(src), ampla && versoesAmplas.get(src)].filter(Boolean).join(', ') || undefined;
}
