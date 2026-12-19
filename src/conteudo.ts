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

export const categorias = [
  { id: 'bolos-decorados', nome: 'Bolos decorados' },
  { id: 'brownies', nome: 'Brownies' },
  { id: 'cupcakes', nome: 'Cupcakes' },
] as const;

export type CategoriaId = (typeof categorias)[number]['id'];

export type ItemCatalogo = {
  id: string;
  nome: string;
  categoria: CategoriaId;
  descricao: string;
  foto: Imagem;
  destaque?: number;
};

export const itensCatalogo: ItemCatalogo[] = [
  {
    id: 'floral', nome: 'Bolo floral', categoria: 'bolos-decorados', foto: fotos.floral,
    descricao: 'Acabamento delicado com orquídeas e tons de verde.',
  },
  {
    id: 'aniversario', nome: 'Bolo de aniversário', categoria: 'bolos-decorados', foto: fotos.aniversario,
    descricao: 'Decoração personalizada com as cores, o nome e a idade da festa.',
  },
  {
    id: 'tematico', nome: 'Bolo infantil temático', categoria: 'bolos-decorados', foto: fotos.infantil,
    descricao: 'Decoração inspirada no tema escolhido para a festa.',
  },
  {
    id: 'cerejas', nome: 'Bolo branco com cerejas', categoria: 'bolos-decorados', foto: fotos.capa,
    descricao: 'Acabamento branco com detalhes de confeitaria e cerejas.',
  },
  {
    id: 'mesversario', nome: 'Bolo de mesversário', categoria: 'bolos-decorados', foto: fotos.mesversario,
    descricao: 'Um modelo com tema de girafa para celebrar os primeiros meses.',
  },
  {
    id: 'batizado', nome: 'Bolo de batizado', categoria: 'bolos-decorados', foto: fotos.batizado,
    descricao: 'Decoração branca com flores e topo de pomba.',
  },
  {
    id: 'bailarina', nome: 'Bolo bailarina', categoria: 'bolos-decorados', foto: fotos.bailarina,
    descricao: 'Acabamento em rosa com bailarina no topo.',
  },
  {
    id: 'vintage', nome: 'Bolo vintage retangular', categoria: 'bolos-decorados', foto: fotos.vintage,
    descricao: 'Decoração clássica com detalhes em creme e flores.',
  },
  {
    id: 'lacos', nome: 'Bolo rosa com laços', categoria: 'bolos-decorados', foto: fotos.encomenda, destaque: 4,
    descricao: 'Acabamento em rosa com laços vermelhos e cerejas.',
  },
  {
    id: 'brownies', nome: 'Brownies de chocolate', categoria: 'brownies', foto: fotos.brownies,
    descricao: 'Brownies de chocolate em porções individuais.',
  },
  ...bolosInstagram,
];
