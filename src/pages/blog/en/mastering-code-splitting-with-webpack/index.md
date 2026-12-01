---
layout: '../../../../layouts/Post.astro'
title: Mastering code splitting with webpack
date: "2019-07-17"
pubDate: "2019-07-17"
description: let's talk about how Webpack can help us to code splitting and achieve the goal of better website performance.
languageKey: en
languageLink: /pt-br/dominando-code-splitting-com-webpack
slug: en/mastering-code-splitting-with-webpack
socialImage: images/en-mastering-code-splitting-with-webpack.png
---

code splitting is a build time process that splits pieces of your code into async chunks, let's talk about how Webpack can help us to code split and achieve the goal of better website performance.


<h2 class="subtitle--separator">But first, How to know when I have to split my code?</h2>

The most expensive part of rendering websites is about downloading, and parsing  Javascript and css. That said, if we don't need to render a specific piece of code on the first render, this code is a good candidate to split and be downloaded by demand, no secrets so far.

Google Chrome has a nice dev tool called `coverage` that shows what percentage of the code delivered it's being used. This might be used as a metric to follow and know how much code might be split and downloaded by demand. 

To use the coverage tool just open your dev tools, `cmd/ctrl + p`, and type `show coverage`:

<figure class="fig" data-fig="coverage.png"><svg class="fig-plate" viewBox="0 0 600 250" role="img" aria-label="The DevTools command menu with show coverage typed in." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="250" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="250" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="250" fill="url(#fig1-grid)"/><rect x="40" y="40" width="110" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="95" y="67.25" font-size="15" fill="#000" text-anchor="middle" font-weight="400">cmd/ctrl</text><text x="170" y="69" font-size="20" fill="#000" text-anchor="middle" font-weight="400">+</text><rect x="190" y="40" width="44" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="212" y="67.25" font-size="15" fill="#000" text-anchor="middle" font-weight="400">p</text><rect x="40" y="110" width="520" height="54" fill="#fff" stroke="#000" stroke-width="2"/><text x="60" y="143" font-size="17" fill="#000" text-anchor="start" font-weight="400">&gt;show coverage</text><line x1="216" y1="124" x2="216" y2="150" stroke="#1E3BD8" stroke-width="2.5"/><rect x="40" y="164" width="520" height="48" fill="#fff" stroke="#000" stroke-width="2"/><rect x="61.400000000000006" y="176" width="61.199999999999996" height="24" fill="#D3D3CC"/><text x="92" y="192.2" font-size="12" fill="#000" text-anchor="middle" font-weight="600">Drawer</text><text x="146" y="193" font-size="15" fill="#000" text-anchor="start" font-weight="400">Show Coverage</text><rect x="46" y="170" width="508" height="36" fill="none" stroke="#FFC400" stroke-width="4"/></svg><figcaption><b>Fig. 1</b> In DevTools, press cmd/ctrl + p and type &gt;show coverage.</figcaption></figure>

then, on the coverage tab click on the reload button and wait until the website is reloaded, this will show you how much code you are using on that specific page per asset downloaded. It's AMAZING! &#128525;

<figure class="fig" data-fig="result.png"><svg class="fig-plate" viewBox="0 0 600 260" role="img" aria-label="The Coverage tab showing commons.js with 46% unused bytes." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="260" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="260" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="260" fill="url(#fig2-grid)"/><rect x="40" y="40" width="210" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="50" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">URL</text><rect x="250" y="40" width="60" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="260" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">Type</text><rect x="310" y="40" width="110" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="320" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">Total</text><rect x="420" y="40" width="140" height="40" fill="none" stroke="#000" stroke-width="2"/><text x="430" y="65" font-size="13" fill="#000" text-anchor="start" font-weight="600">Unused</text><rect x="40" y="80" width="210" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="50" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">localhost:8000/commons.js</text><rect x="250" y="80" width="60" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="260" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">JS</text><rect x="310" y="80" width="110" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="320" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">2 664 695</text><rect x="420" y="80" width="140" height="44" fill="none" stroke="#000" stroke-width="2"/><text x="430" y="107" font-size="12" fill="#000" text-anchor="start" font-weight="400">1 224 473</text><text x="40" y="170" font-size="13" fill="#000" text-anchor="start" font-weight="400">commons.js</text><rect x="40" y="182" width="280.8" height="44" fill="#000"/><rect x="320.8" y="182" width="239.20000000000002" height="44" fill="#FFC400"/><text x="332.8" y="210" font-size="16" fill="#000" text-anchor="start" font-weight="600">46%</text></svg><figcaption><b>Fig. 2</b> The Coverage tab after a reload: 46% of commons.js is never used (the yellow part).</figcaption></figure>

In the example above, 46% of the code delivered is `not` being used! but that metric is also relative, depends on file size and many other variables, so the context/scenario is super important when using these tools.


## Code splitting and webpack

With webpack we have two ways to work with code splitting, static and "dynamic" imports, both using [dynamic imports es2020 feature](https://v8.dev/features/dynamic-import)

### Static import

- Good to use when importing heavy javascript libraries/modules
- Anything temporal - things that aren't visible all the time on your page, tooltip, modal/dialog and even the rest of the page that comes only on scroll could be considered temporal
- Routes

To use static imports on your code just do: 

```js
import('path/to/myModule.js')
  .then((module) => {...})
```

Or, even better, making a function to import the module when necessary, the import of the file itself is made just one time, then is cached and the next time calling the function the module is returned instantly, e.g:

```js
const getModule = () ⇒ import('path/to/myModule.js')

getModule()
  .then(module => {...})
```

### Dynamic import

"Dynamic" imports aren't really dynamic since they are made at build time. Using dynamic imports it's like saying to Webpack: Hey Webpack, please do all possibilities of chunks in this specific path at build time. So in this way, we can pass the chunk file that we wanna import using variables which makes this process kinda dynamic.

Considering we have a folder of themes like:

```js
themes
  └── dark.js
  └── light.js
```

As an example we can do like:

```js
const getTheme = (theme) ⇒ import(`path/to/themes/${theme}`)

getTheme('dark')
  .then(theme => {...})
```

This way webpack will create chunks for each theme file inside the themes folder, this technique is called `ContextModule` into webpack code. 

## Magic comments

### webpackChunkName

```js
import(/* webpackChunkName: "my-chunk-name" */ 'path/to/myModule.js')
```

By default webpack creates chunk names following a numeral order, 1.js, 2.js, 3.js which makes the process of debugging harder to recognize which file was imported. using `webpackChunkName` we can rename the chunk file, it's important to remember that for this magic comment work we should be using the config `output.chunkFileName: [name].whateverDoYouWantHere.js` on webpack.config file.

this is only helpful on dev mode, so we can do like:

```js
if(process.NODE_ENV === 'development') {
  import(/* webpackChunkName: "my-chunk-name" */ 'path/to/myModule.js')
} else {
  import('path/to/myModule.js')
}

```

The `if` part will be removed if the build is running in production mode, and the `else` part if in dev mode. This is known as dead-code elimination, tools like Uglify.js and others do that to reduce bundle size.

### webpackMode

```js
import(/* webpackMode: "lazy" */ `path/to/themes/${theme}`)
```

the magic comment webpackMode has four types of value:

- lazy: generate chunks for each dynamic imported module, perfect choice to be used in production mode.
- lazy-once: generate a single chunk that can satisfy all calls to import statement, perfect  choice to dev mode reducing the "bundling" time.
- eager: generates no extra chunk, all modules are included in the current chunk and no additional network requests are made. 
- weak: this is useful for universal rendering when required chunks are always manually served in initial requests, a Promise is still returned, but only successfully resolves if the chunks are already with the client. If the module is not available, the Promise is rejected. A network request will never be performed

### Prefetch and Preload

```js
import(/* webpackPrefetch: true */ `path/to/themes/${theme}`)

import(/* webpackLoad: true */ `path/to/themes/${theme}`)
```

both comments above will create a link tag with `rel=prefetch` or `rel=preload` automatically for you, prefetching or preloading your chunks depends on the situation. if you don't know what prefetch and preload links do, I highly recommend you to read that post [Preload, Prefetch And Priorities in Chrome](https://medium.com/reloading/preload-prefetch-and-priorities-in-chrome-776165961bbf).

This were my notes of [Web performance with webpack](https://frontendmasters.com/courses/performance-webpack/) course, I hope you have learned something new today, see you next time! ❤️