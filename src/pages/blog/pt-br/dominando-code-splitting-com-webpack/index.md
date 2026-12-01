---
layout: '../../../../layouts/Post.astro'
title: Dominando code splitting com webpack
date: "2019-07-17"
pubDate: "2019-07-17"
description: Vamos conversar sobre como Webpack pode ajudar no processo de code splitting para atingir a meta de um site mais performático.
languageKey: pt-br
languageLink: /en/mastering-code-splitting-with-webpack
slug: pt-br/dominando-code-splitting-com-webpack
socialImage: images/pt-br-dominando-code-splitting-com-webpack.png
---

Code Splitting é um processo em build time que quebra parte do seu código em pequenos pedaços que são requisitados de forma assíncrona, apenas quando necessário. Vamos conversar sobre como Webpack pode ajudar no processo de Code Splitting para atingir a meta de um site mais performático.

<h2 class="subtitle--separator">Mas primeiro, como saber quando eu tenho que quebrar o meu código em pequenos pedaços (chunks)?</h2>

Os processos mais caros quando falamos sobre renderizar um Website são os processos de download e parsing do Javascript e CSS. Sabendo desse fato, se nós não precisamos de uma parte específica do código no primeiro render, esse código é um ótimo candidato para ser quebrado em uma outra parte e ser baixado sobre demanda. 

O Google Chrome tem uma ótima ferramenta chamada `coverage` que nos mostra qual porcentagem do código baixado está ou não está sendo usado. Isso pode ser usado como uma métrica para seguir e saber o quanto do código baixado poderia ser quebrado em partes assíncronas.

Para usar essa ferramenta abra o dev tools do Chrome, `cmd/ctrl + p`, e digite `show coverage`:

<figure class="fig" data-fig="coverage.png"><svg class="fig-plate" viewBox="0 0 600 250" role="img" aria-label="O menu de comandos do DevTools com show coverage digitado." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="250" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="250" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="250" fill="url(#fig1-grid)"/><rect x="40" y="40" width="110" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="95" y="67.25" font-size="15" fill="#000" text-anchor="middle" font-weight="400">cmd/ctrl</text><text x="170" y="69" font-size="20" fill="#000" text-anchor="middle" font-weight="400">+</text><rect x="190" y="40" width="44" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="212" y="67.25" font-size="15" fill="#000" text-anchor="middle" font-weight="400">p</text><rect x="40" y="110" width="520" height="54" fill="#fff" stroke="#000" stroke-width="2"/><text x="60" y="143" font-size="17" fill="#000" text-anchor="start" font-weight="400">&gt;show coverage</text><line x1="216" y1="124" x2="216" y2="150" stroke="#1E3BD8" stroke-width="2.5"/><rect x="40" y="164" width="520" height="48" fill="#fff" stroke="#000" stroke-width="2"/><rect x="61.400000000000006" y="176" width="61.199999999999996" height="24" fill="#D3D3CC"/><text x="92" y="192.2" font-size="12" fill="#000" text-anchor="middle" font-weight="600">Drawer</text><text x="146" y="193" font-size="15" fill="#000" text-anchor="start" font-weight="400">Show Coverage</text><rect x="46" y="170" width="508" height="36" fill="none" stroke="#FFC400" stroke-width="4"/></svg><figcaption><b>Fig. 1</b> No DevTools, aperte cmd/ctrl + p e digite &gt;show coverage.</figcaption></figure>

Uma vez que abrimos a opção coverage, clique no botão de reload e espere até que nosso site seja completamente carregado. Os resultados vão nos motrar o quanto do código carregado por arquivo está sendo usado. É maravilhoso! &#128525;

<figure class="fig" data-fig="result.png"><svg class="fig-plate" viewBox="0 0 600 260" role="img" aria-label="A aba Coverage mostrando o commons.js com 46% de bytes não usados." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="260" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="260" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="260" fill="url(#fig2-grid)"/><rect x="40" y="40" width="210" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="50" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">URL</text><rect x="250" y="40" width="60" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="260" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">Type</text><rect x="310" y="40" width="110" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="320" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">Total</text><rect x="420" y="40" width="140" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="430" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">Unused</text><rect x="40" y="80" width="210" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="50" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">localhost:8000/commons.js</text><rect x="250" y="80" width="60" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="260" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">JS</text><rect x="310" y="80" width="110" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="320" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">2 664 695</text><rect x="420" y="80" width="140" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="430" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">1 224 473</text><text x="40" y="170" font-size="13" fill="#000" text-anchor="start" font-weight="400">commons.js</text><rect x="40" y="182" width="280.8" height="44" fill="#000"/><rect x="320.8" y="182" width="239.20000000000002" height="44" fill="#FFC400"/><text x="332.8" y="210" font-size="16" fill="#000" text-anchor="start" font-weight="600">46%</text></svg><figcaption><b>Fig. 2</b> A aba Coverage depois de recarregar: 46% do commons.js nunca é usado (a parte amarela).</figcaption></figure>

No exemplo abaixo, 46% do código entregue `não` está sendo usado, essa métrica também é relativa, dependende do tamanho do arquivo e de muitas outras variáveis. Então é sempre bom entender o contexto que estamos trabalhando quando estivermos usando essas ferramentas.

## Code splitting e webpack

Com Webpack nos temos duas formas de trabalhar com Code Splitting, imports estáticos e dinâmicos. As duas formas usam [dynamic imports, uma feature do es2020](https://v8.dev/features/dynamic-import)

### Imports estáticos

- É bom para ser usado quanto estivermos importando bibliotecas/módulos de Javascript pesados.
- Qualquer parte do código que chamamos de temporal, ou seja, coisas que não são vísiveis todo o tempo na sua página, exemplos: tooltips, modais/alertas.
- Rotas.

Para usar imports estáticos no seu código, é muito simples: 

```js
import('path/to/myModule.js')
  .then((module) => {...})
```

Ou ainda melhor, criando uma função que importa o módulo quando necessário. O import do arquivo é feito apenas uma vez, depois da primeira é cacheado e na próxima vez que usar a função o módulo é retornado instantaneamente, exemplo:

```js
const getModule = () ⇒ import('path/to/myModule.js')

getModule()
  .then(module => {...})
```

### Imports Dinamicos

Imports dinâmicos não são de verdade dinâmicos, porque eles acontecem em build time. Ao usar imports dinâmicos estamos dizendo para o Webpack: Ei Webpack, por favor, crie todos os chunks possíveis para o caminho que eu estou te passando, seja uma pasta, ou várias em build time. Dessa forma nos conseguimos usar variáveis o que torna esse processo de import "dinâmico".

Vamos considerar que nós temos uma pasta de temas, ex:

```js
themes
  └── dark.js
  └── light.js
```

Como exemplo nós poderiamos importar os temas assim:

```js
const getTheme = (theme) ⇒ import(`path/to/themes/${theme}`)

getTheme('dark')
  .then(theme => {...})
```

Dessa forma o Webpack vai criar todos os possíveis chunks em build time para cada tema dentro da pasta `themes`, essa técnica é chamada de `ContextModule` dentro do código do Webpack.

## Comentários Mágicos

### webpackChunkName

```js
import(/* webpackChunkName: "my-chunk-name" */ 'path/to/myModule.js')
```
Por default o Webpack cria os nomes dos chunks seguindo uma ordem numérica, 1.js, 2.js, 3.js, o que torna o processo de reconhecer quais arquivos foram importados difícil. Usando `webpackChunkName` nós podemos renomear o chunk, é importante lembrar que para esse comentário mágico funcionar nós devemos estar usando `output.chunkFileName: [name].whateverDoYouWantHere.js` no arquivo de configuração do Webpack.

Isso é útil apenas no modo de desenvolvimento, então podemos fazer algo do tipo ao importar o arquivo:

```js
if(process.NODE_ENV === 'development') {
  import(/* webpackChunkName: "my-chunk-name" */ 'path/to/myModule.js')
} else {
  import('path/to/myModule.js')
}

```

O `if` vai ser removido se o build estiver sendo rodado em modo de produção, e o `else` se estiver rodando em modo de desenvolvimento. Isso é conhecido como `dead-code elimination` ou em pt-br eliminação do código morto, ferramentas como Uglify.js e outras usam isso para reduzir o tamanho do arquivo final.

### webpackMode

```js
import(/* webpackMode: "lazy" */ `path/to/themes/${theme}`)
```

O comentário mágico `webpackMode` pode receber 4 tipos de valores:

- lazy: gera um chunk para cada arquivo importado dinamicamente, melhor opção para ser usado em produção.
- lazy-once: gera um chunk apenas que pode satisfazer a condição do import dinâmico, melhor opção para o modo de desenvolvimento reduzindo o tempo de de gerar os arquivos finais do Webpack.
- eager: não gera nenhum chunk extra, todos os módulos são gerados em apenas um arquivo e nenhum request extra é feito.
- weak: útil para universal rendering / ou server side rendering, onde os arquivos são servidos manualmente no primeiro render. O que acontece é que ao requisitar um módulo uma promisse é sempre retornada, mas essa promisse só retorna com sucesso se requisitada pelo client side. Um novo request nunca é feito, pois os arquivos já estão no client pois foram servidos pelo servidor.

### Prefetch e Preload

```js
import(/* webpackPrefetch: true */ `path/to/themes/${theme}`)

import(/* webpackLoad: true */ `path/to/themes/${theme}`)
```

Os dois comentários mágicos, irão criar uma tag link com `rel=prefetch` ou `rel=preload` automaticamente para você fazer o prefetching ou preloading dos seus chunks dependendo da implementação. Se você não sabe o que prefetch e preload links fazem, eu recomendo
a leitura do post [Preload, Prefetch And Priorities in Chrome](https://medium.com/reloading/preload-prefetch-and-priorities-in-chrome-776165961bbf).

Essas foram minhas anotações do curso [Web performance with webpack](https://frontendmasters.com/courses/performance-webpack/). Espero que você tenha aprendido alguma coisa nova hoje, te vejo no próximo post! ❤️