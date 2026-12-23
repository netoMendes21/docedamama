import { bolosInstagram } from './bolos-instagram';
import { fotos } from './imagens';
import type { Imagem } from './imagens';

export const marca = {
  nome: 'Doces da Mamá',
  slogan: 'O principal ingrediente é o amor',
  localizacao: 'Grussaí, São João da Barra/RJ',
  whatsapp: { numero: '(22) 99822-9378', url: 'https://wa.me/5522998229378' },
  instagram: { perfil: '@docesdamaysinha', url: 'https://www.instagram.com/docesdamaysinha/' },
} as const;

/** Cada ocasião tem uma cor, usada na lista da página inicial e na abertura do catálogo. */
export const categorias = [
  { id: 'infantil', nome: 'Infantil', cor: '#a5dbe2' },
  { id: 'florais', nome: 'Florais e vintage', cor: '#f7b3c2' },
  { id: 'adulto', nome: 'Aniversário adulto', cor: '#fbcf7e' },
  { id: 'mesversario', nome: 'Mesversário e 1 ano', cor: '#c5d6a4' },
  { id: 'celebracoes', nome: 'Batizado e casamento', cor: '#f6e3cf' },
  { id: 'doces', nome: 'Doces e chocolate', cor: '#d3b5e3' },
] as const;

export const corDoCatalogo = '#f7b3c2';

export type CategoriaId = (typeof categorias)[number]['id'];

export type ItemCatalogo = {
  id: string;
  nome: string;
  categoria: CategoriaId;
  descricao: string;
  foto: Imagem;
  /** Posição na galeria da página inicial. Os números 1 e 8 aparecem em tamanho grande. */
  destaque?: number;
};

export const itensCatalogo: ItemCatalogo[] = [
  {
    id: 'lacos', nome: 'Bolo rosa com laços', categoria: 'florais', foto: fotos.encomenda,
    descricao: 'Acabamento em rosa com laços vermelhos e cerejas.',
  },
  {
    id: 'cerejas', nome: 'Bolo branco com cerejas', categoria: 'florais', foto: fotos.capa, destaque: 1,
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
    id: 'mesversario', nome: 'Bolo girafinha de dois meses', categoria: 'mesversario', foto: fotos.mesversario, destaque: 10,
    descricao: 'Um modelo com tema de girafa para celebrar os primeiros meses.',
  },
  {
    id: 'batizado', nome: 'Bolo de batizado com flores', categoria: 'celebracoes', foto: fotos.batizado,
    descricao: 'Decoração branca com flores e topo de pomba.',
  },
  {
    id: 'bailarina', nome: 'Bolo bailarina', categoria: 'infantil', foto: fotos.bailarina,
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
