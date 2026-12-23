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
| Marca, contatos, ocasiões (nome e cor) e produtos | `src/conteudo.ts` e `src/bolos-instagram.ts` |
| Bolos e cores da abertura | `src/hero.tsx` |
| Página inicial, cabeçalho e rodapé | `src/doceriamama.tsx` |
| Filtros e busca do catálogo | `src/catalogo.tsx` |
| Foto ampliada | `src/foto-ampliada.tsx` |
| Entrada dos bolos pelas laterais | `src/use-entrada-lateral.ts` |
| Moldura da logo | `src/moldura.tsx` |
| Fotos, botões e links de contato | `src/componentes.tsx` |
| Endereços e rotas | `src/caminhos.ts` e `src/roteador.tsx` |
| Cores, fontes, toldo e peças comuns | `src/estilos.css` |
| Visual de cada seção | `src/doceriamama.css` |
| Logo e fotografias | `assets/` e `src/imagens.ts` |

Para incluir um bolo, coloque a foto em `assets/bolos/` e cadastre o item em `src/bolos-instagram.ts`, com uma das ocasiões de `src/conteudo.ts`. As versões menores em WebP são geradas pelo Vite. O campo `destaque` define a posição na galeria da página inicial; os números 1 e 8 aparecem em tamanho grande.

A landing fica em `/` e o catálogo em `/catalogo`. O catálogo aceita `categoria`, `busca` e `foto` na URL, então dá para compartilhar uma ocasião ou um bolo específico. O botão "Quero um assim" abre o WhatsApp com o nome do bolo e o link da foto.

## Identidade

- **Moldura:** o contorno da logo, em chocolate com pesponto, emoldura as fotos da abertura.
- **Toldo:** listras e barrado em ondas abrem cada página, na cor do bolo ou da ocasião.
- **Cores:** chocolate para texto, cereja para ações, rosa glacê e azul do prato da logo como fundos.
- **Letras:** Sansita Swashed nos títulos e DM Sans nos textos.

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
