import { bolosInstagram } from './bolos-instagram';
import { fotos } from './imagens';
import type { Imagem } from './imagens';

export const marca = {
  nome: 'Doces da Mamá',
  slogan: 'O principal ingrediente é\u00a0o\u00a0amor',
  localizacao: 'Grussaí, São João da Barra/RJ',
  whatsapp: { numero: '(22) 99822-9378', url: 'https://wa.me/5522998229378' },
  instagram: { perfil: '@docesdamaysinha', url: 'https://www.instagram.com/docesdamaysinha/' },
} as const;

/**
 * Quem confeita. `historia` é um texto provisório, um item por parágrafo:
 * troque por como ela começou, com as palavras dela.
 */
export const confeiteira = {
  nome: 'Angélica',
  historia: [
    'É ela quem confeita os bolos da Doces da Mamá, sempre por encomenda.',
    'Você conta como vai ser a festa, manda uma foto ou só uma ideia, e a Angélica pensa nas cores, nas flores e no topo que combinam.',
  ],
} as const;

/** Cada ocasião tem um bolo de capa, usado na página inicial. `curto` é o nome na aba do catálogo. */
export const categorias = [
  { id: 'infantil', nome: 'Infantil', curto: 'Infantil', capa: 'tematico' },
  { id: 'florais', nome: 'Florais e vintage', curto: 'Florais', capa: 'rosa-floral-perolas' },
  { id: 'adulto', nome: 'Aniversário adulto', curto: 'Adulto', capa: 'azul-macarons-dourados' },
  { id: 'mesversario', nome: 'Mesversário e 1 ano', curto: 'Mesversário', capa: 'mesversario-safari' },
  { id: 'celebracoes', nome: 'Batizado e casamento', curto: 'Celebrações', capa: 'batizado' },
  { id: 'doces', nome: 'Doces e chocolate', curto: 'Doces', capa: 'cupcakes-florais-roxos' },
] as const;

export type CategoriaId = (typeof categorias)[number]['id'];

export type ItemCatalogo = {
  id: string;
  nome: string;
  categoria: CategoriaId;
  descricao: string;
  foto: Imagem;
  /** Posição na galeria da página inicial. */
  destaque?: number;
  /** Recorte da miniatura, de 0 (mostra o topo) a 100 (mostra a base). Use valores baixos em bolos altos. */
  altura?: number;
};

export const itensCatalogo: ItemCatalogo[] = [
  {
    id: 'lacos', nome: 'Bolo rosa com laços', categoria: 'florais', foto: fotos.encomenda,
    descricao: 'Acabamento em rosa com laços vermelhos e cerejas.',
  },
  {
    id: 'cerejas', nome: 'Bolo branco com cerejas', categoria: 'florais', foto: fotos.capa,
    descricao: 'Acabamento branco com detalhes de confeitaria e cerejas.',
  },
  {
    id: 'floral', nome: 'Bolo com orquídeas', categoria: 'florais', foto: fotos.floral,
    descricao: 'Acabamento delicado com orquídeas e tons de verde.',
  },
  {
    id: 'tematico', nome: 'Bolo do Scooby-Doo', categoria: 'infantil', foto: fotos.infantil,
    descricao: 'Castelo, van da turma e personagens sobre cobertura azul.',
  },
  {
    id: 'aniversario', nome: 'Bolo verde e branco de 34 anos', categoria: 'adulto', foto: fotos.aniversario,
    descricao: 'Pinceladas de verde, nome em dourado e a idade no topo.',
  },
  {
    id: 'mesversario', destaque: 5, nome: 'Bolo girafinha de dois meses', categoria: 'mesversario', foto: fotos.mesversario, altura: 25,
    descricao: 'Um modelo com tema de girafa para celebrar os primeiros meses.',
  },
  {
    id: 'batizado', nome: 'Bolo de batizado com flores', categoria: 'celebracoes', foto: fotos.batizado,
    descricao: 'Decoração branca com flores e topo de pomba.',
  },
  {
    id: 'bailarina', nome: 'Bolo bailarina', categoria: 'infantil', foto: fotos.bailarina, altura: 25,
    descricao: 'Acabamento em rosa com bailarina no topo.',
  },
  {
    id: 'vintage', nome: 'Bolo vintage retangular', categoria: 'florais', foto: fotos.vintage,
    descricao: 'Decoração clássica com detalhes em creme e flores.',
  },
  ...bolosInstagram,
  {
    id: 'brownies', nome: 'Brownies de chocolate', categoria: 'doces', foto: fotos.brownies,
    descricao: 'Brownies de chocolate em porções individuais.',
  },
];
