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
| Marca, contatos, categorias e produtos | `src/conteudo.ts` |
| Landing, navegação e rodapé | `src/doceriamama.tsx` |
| Filtros, busca e ampliação de fotos | `src/catalogo.tsx` |
| Cards, ícones e links de contato | `src/componentes.tsx` |
| Endereços e configuração das rotas | `src/caminhos.ts` e `src/roteador.tsx` |
| Cores, fontes e ajustes responsivos | `src/estilos.css` e `src/doceriamama.css` |
| Logo e fotografias | `assets/` e `src/imagens.ts` |

Cadastre cada produto com uma foto em `src/conteudo.ts` ou `src/bolos-instagram.ts`. Use `destaque` com um número para definir a posição do item na galeria da página inicial.

O `index.html` carrega o aplicativo. O React Router exibe a landing em `/` e o catálogo em `/catalogo`. Os endereços anteriores redirecionam para essas duas páginas. A galeria usa os parâmetros `categoria` e `busca` na URL, permitindo compartilhar a seleção.

Os botões de contato abrem o WhatsApp. Na foto ampliada de um produto, o link de consulta preenche a mensagem com o nome do item. O atalho flutuante aparece no canto inferior direito. Os ícones oficiais vieram dos pacotes de marca do [Instagram](https://www.meta.com/brand/resources/instagram/instagram-brand/) e do [WhatsApp](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/).

O [CMSFilterGallery do Framer](https://framer.com/m/CMSFilterGallery-IaQshF.js@0ndMlmb0xz2d769pdHWa) serviu de referência para os filtros, a busca e a ampliação de fotos implementados em React.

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
