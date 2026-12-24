# Doces da Mamá

Landing page e catálogo da Doces da Mamá, em Grussaí, São João da Barra/RJ. O projeto usa React, React Router, TypeScript, Tailwind CSS e Vite.

## Abrir no computador

Com Node.js 22.12 ou mais recente, abra o terminal nesta pasta e execute:

```sh
npm ci
npm run dev
```

Abra o endereço local que o Vite exibir.

## Editar

| O que trocar | Arquivo |
| --- | --- |
| Marca, contatos, história da Angélica, ocasiões e produtos | `src/conteudo.ts` e `src/bolos-instagram.ts` |
| Abertura | `src/hero.tsx` |
| Ordem da página inicial, faixa de frases, contato e rodapé | `src/doceriamama.tsx` |
| Barra do topo e menu do celular | `src/cabecalho.tsx` |
| Bloco da confeiteira | `src/quem-faz.tsx` |
| Busca e filtro do catálogo | `src/catalogo.tsx` |
| Abas, grade e foto ampliada do catálogo | `src/galeria.tsx` |
| Página de cada bolo | `src/bolo.tsx` |
| Cartões de ocasião | `src/ocasioes.tsx` |
| Bolos subindo ao rolar a página | `src/use-entrada-vertical.ts` |
| Atalho do WhatsApp no canto | `src/whatsapp-flutuante.tsx` |
| Fotos, botões, cartão de bolo e links de contato | `src/componentes.tsx` |
| Endereços e rotas | `src/caminhos.ts` e `src/roteador.tsx` |
| Cores, fontes, vidro e peças comuns | `src/estilos.css` |
| Visual de cada seção | `src/doceriamama.css` |
| Logo e fotografias | `assets/` e `src/imagens.ts` |

Para incluir um bolo, coloque a foto em `assets/bolos/` e cadastre o item em `src/bolos-instagram.ts`, com uma das ocasiões de `src/conteudo.ts`. As versões menores em WebP são geradas pelo Vite. O campo `destaque` define a posição na galeria da página inicial. Mantenha 6 bolos para fechar as fileiras. Se a miniatura cortar o topo de um bolo alto, use o campo `altura`.

A foto da abertura é ilustrativa e não é um bolo da casa: veio do [Unsplash](https://unsplash.com/pt-br/fotografias/bolo-de-fondant-Rejlvd47WjI), de Ellie Ellien, com licença de uso gratuito. Para trocar, mude `abertura` em `src/imagens.ts`, com uma foto em pé, de fundo escuro e liso, com o bolo na metade de baixo.

O catálogo (`src/galeria.tsx`) foi adaptado do componente [ProjectGalleryLine](https://framer.com/m/ProjectGalleryLine-QrHUnH.js@nX4gTqzJKcsC3gWrRS78), do Framer, com a biblioteca `motion`.

O texto sobre a Angélica é provisório. Quando houver a história de como ela começou, troque a lista `historia` em `src/conteudo.ts`, um item por parágrafo.

A landing fica em `/`, o catálogo em `/catalogo` e cada bolo em `/catalogo/<id>`. O catálogo aceita `categoria` e `busca` na URL; links antigos com `foto` levam à página do bolo. O botão "Quero um assim" abre o WhatsApp com o nome do bolo e o link da página dele.

## Identidade

- **Fundo branco**, com rosa bem claro em dois blocos. A cor fica por conta das fotos.
- **Cores:** marrom da logo, escurecido, nos textos e no rodapé; rosa do filete da logo, escurecido, nos botões e destaques.
- **Letras:** Alex Brush, a mesma da logo, nas palavras em destaque; DM Sans no resto.
- **Vidro fosco** (classe `vidro`) só no que fica por cima de uma foto ou da página rolando.

Os ícones oficiais vieram dos pacotes de marca do [Instagram](https://www.meta.com/brand/resources/instagram/instagram-brand/) e do [WhatsApp](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/).

## Compilar

```sh
npm run build
npm run preview
```

O build gera a pasta `dist/`. Na hospedagem, publique essa pasta e configure uma reescrita para servir `index.html` nas URLs que não correspondem a arquivos físicos. Isso permite abrir ou recarregar `/catalogo` via URL direta. Em um subdiretório, compile com `npm run build -- --base=/nome-do-subdiretorio/` e aplique a reescrita dentro desse prefixo.

## Fotos da versão anterior

As fotos geradas para a versão anterior estão em `public/fotos/`. A capa foi gerada separadamente. As outras seis vieram de uma grade distribuída em arquivos individuais.

<details>
<summary>Prompts das imagens</summary>

**Capa**

> Photorealistic horizontal 3:2 landscape hero photograph for a Brazilian artisan cake catalog. A whole layer cake with ivory Swiss buttercream, fresh strawberries and a single removed slice on a ceramic cream cake stand, set on warm brown wood and chocolate linen. Cake on the right 55% with a little breathing room to its right. Left 45% subdued, uncluttered dark brown shadow for white site text laid over it. Warm side light, tactile crumbs, moody artisanal food editorial. In focus and appetizing. No text, lettering, logos, graphics, hands or watermark.

**Grade de fotografias**

> Create one horizontal 3:2 contact sheet of exactly six equally sized, edge-to-edge, tightly framed square editorial photographs in a clean grid of 3 columns by 2 rows, hard straight boundaries at exact thirds and half, no gaps, margins, borders, lettering or decoration. Top left cream strawberry sponge cake slice with strawberries on terracotta linen. Top middle chocolate brigadeiro cake slice with chocolate curls on earthy olive ceramic. Top right lemon loaf cake on parchment, cut slice, sage background. Bottom left berry mini celebration cakes with different piping styles. Bottom middle natural overhead artisanal bakery worktop with whisks and hands decorating a cake. Bottom right baker in an apron from the shoulders down piping a beautiful dark chocolate cake alongside ingredients. Six separate scenes individually centered. Warm natural photographs, real food, no text.

</details>
