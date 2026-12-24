import type { ReactNode } from 'react';
import { createBrowserRouter, Navigate, useLocation } from 'react-router';
import { rotas } from './caminhos';
import { Bolo } from './bolo';
import { Catalogo } from './catalogo';
import { LinkBotao } from './componentes';
import { marca } from './conteudo';
import { LandingMama, LayoutMama } from './doceriamama';

function Pagina({ titulo, descricao, children }: { titulo: string; descricao: string; children: ReactNode }) {
  return (
    <>
      <title>{`${titulo} | ${marca.nome}`}</title>
      <meta name="description" content={descricao} />
      {children}
    </>
  );
}

function Redirecionar({ destino, ancora }: { destino: string; ancora?: string }) {
  const { search, hash } = useLocation();
  return <Navigate replace to={{ pathname: destino, search, hash: ancora ?? hash }} />;
}

const enderecosAntigos = [
  { path: '/index.html', destino: rotas.inicio },
  { path: '/catalogo.html', destino: rotas.catalogo },
  { path: '/doceriamama', destino: rotas.inicio },
  { path: '/doceriamama/index.html', destino: rotas.inicio },
  { path: '/doceriamama/catalogo', destino: rotas.catalogo },
  { path: '/doceriamama/catalogo/index.html', destino: rotas.catalogo },
  { path: '/sobre', destino: rotas.inicio, ancora: '#quem-faz' },
  { path: '/sobre.html', destino: rotas.inicio, ancora: '#quem-faz' },
  { path: '/ocasioes', destino: rotas.catalogo },
  { path: '/ocasioes.html', destino: rotas.catalogo },
];

export const roteador = createBrowserRouter([
  {
    Component: LayoutMama,
    children: [
      {
        index: true,
        element: (
          <Pagina titulo="Bolos e doces artesanais" descricao={`Bolos decorados sob encomenda em ${marca.localizacao}.`}>
            <LandingMama />
          </Pagina>
        ),
      },
      {
        path: rotas.catalogo,
        element: (
          <Pagina titulo="Catálogo de bolos e doces" descricao="Veja os bolos decorados, brownies e cupcakes. Consulte sua encomenda pelo WhatsApp.">
            <Catalogo />
          </Pagina>
        ),
      },
      { path: `${rotas.catalogo}/:id`, element: <Bolo /> },
      ...enderecosAntigos.map(({ path, ...destino }) => ({ path, element: <Redirecionar {...destino} /> })),
      {
        path: '*',
        element: (
          <Pagina titulo="Página não encontrada" descricao="Página não encontrada.">
            <section className="wrap catalogo-abertura">
              <h1>Página não encontrada</h1>
              <p>O endereço mudou ou foi digitado errado.</p>
              <LinkBotao to={rotas.catalogo}>Ver o catálogo</LinkBotao>
            </section>
          </Pagina>
        ),
      },
    ],
  },
], { basename: import.meta.env.BASE_URL });
