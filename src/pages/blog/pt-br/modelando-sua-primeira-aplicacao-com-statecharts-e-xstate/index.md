---
layout: '../../../../layouts/Post.astro'
title: Modelando sua primeira aplicação com Statecharts e Xstate
date: "2020-11-22"
pubDate: "2020-11-22"
description: Nesse e nos próximos posts vamos contruir uma aplicação utilizando Statecharts e a ajuda da lib Xstate...
languageKey: pt-br
languageLink: /en/modeling-your-first-application-using-statecharts-and-xstate
socialImage: images/pt-br-modelando-sua-primeira-aplicacao-com-statecharts-e-xstate.png
slug: pt-br/modelando-sua-primeira-aplicacao-com-statecharts-e-xstate
---


Nesse e nos próximos posts vamos contruir uma aplicação utilizando Statecharts e a ajuda da lib Xstate. Os posts serão quebrados em 2 partes:

- O post que você está lendo será como modelar sua aplicação utilizando Statecharts e Xstate/Viz onde vamos cubrir alguns dos principais conceitos de Statecharts.
- Escrevendo sua aplicação com React e Xstate

Sem mais delongas, bora pro post de hoje!

Antes de começarmos a modelar uma aplicação, precisamos entender um pouco mais sobre alguns dos conceitos de Statecharts, vale lembrar também que todos os exemplos serão usando Xstate mas você não precisa de nenhuma lib para começar usar hoje mesmo. Durante o desenvolvimento do modelo, vamos cobrir os seguintes conceitos:

- context
- state
- invoke
- actions
- guards

Uma das features mais legais do Xstate é poder vizualizar seu código, hoje vamos usar o xstate/viz que vai nos ajudar a criar nosso modelo. Antes de mais nada, abra o seguinte link: xstate/viz , você provavelmente verá uma página igual a da imagem abaixo, ele irá iniciar com uma fetch machine e com o código do exemplo do lado direito.

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-1.png"><svg class="fig-plate" viewBox="0 0 600 390" role="img" aria-label="xstate/viz com o exemplo da fetch machine e o seu código." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="390" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="390" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="390" fill="url(#fig1-grid)"/><rect x="30" y="30" width="540" height="330" fill="none" stroke="#000" stroke-width="2"/><line x1="30" y1="62" x2="570" y2="62" stroke="#000" stroke-width="2"/><text x="46" y="52" font-size="13" fill="#000" text-anchor="start" font-weight="600">xstate/viz</text><rect x="50" y="90" width="250" height="110" fill="none" stroke="#000" stroke-width="1.5"/><text x="62" y="108" font-size="11" fill="#000" text-anchor="start" font-weight="600">fetch</text><rect x="62" y="140" width="64" height="36" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="94" y="162.2" font-size="12" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><path d="M126,158 H158" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig1-arrow)"/><rect x="162" y="140" width="80" height="36" fill="none" stroke="#000" stroke-width="2.5"/><text x="202" y="162.2" font-size="12" fill="#000" text-anchor="middle" font-weight="400">loading</text><rect x="360" y="62" width="210" height="298" fill="#000" stroke="#000" stroke-width="2"/><text x="376" y="90" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">const fetchMachine =</text><text x="376" y="107" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">Machine({</text><text x="388" y="124" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">id: 'fetch',</text><text x="388" y="141" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">initial: 'idle',</text><text x="388" y="158" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">states: {</text><text x="400" y="175" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">idle: {</text><text x="412" y="192" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">on: {</text><text x="424" y="209" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">FETCH: 'loading'</text><text x="412" y="226" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">}</text><text x="400" y="243" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">},</text><text x="400" y="260" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">loading: {…},</text><text x="388" y="277" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">}</text><text x="376" y="294" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">})</text><rect x="489.4" y="324" width="61.199999999999996" height="24" fill="#FFC400"/><text x="520" y="340.2" font-size="12" fill="#000" text-anchor="middle" font-weight="600">UPDATE</text></svg><figcaption><b>Fig. 1</b> O xstate/viz desenha a máquina à esquerda a partir do código à direita. Clique em update depois de editar o código.</figcaption></figure>

A primeira coisa que vamos fazer é atualizar o código no Xstate/Viz para o código abaixo e clicar em update:

```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
    states: {
      idle: {}
    }
  });
```

O código acima é o código basico para iniciarmos uma nova State Machine, cada state machine recebe um id único, um estado inicial e claro, a lista de estados disponíveis. O resultado será:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-2.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="A máquina catsApp só com o estado idle." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig2-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig2-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text></svg><figcaption><b>Fig. 2</b> Uma máquina nova com um único estado, idle.</figcaption></figure>

A primeira coisa a se fazer é pensar em quais estados nossa aplicação pode ter, nesse exemplo vamos criar uma aplicação que, ao clicar em um botão busca de uma API uma imagem de um gatinho. A aplicação também tratará errors na api, habilitando o usuário a tentar novamente por 3 vezes consecutivas caso a API retorne errors.

Com essa breve descrição podemos então dizer que nossa aplicação terá os seguintes estados:

- idle
- loading
- success
- error
- cant_retry

O resultado em código ficaria assim:


```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
    states: {
      idle: {},
      loading: {},
      success: {},
      error: {},
      cant_retry: {}
    }
  });
```

E o resultado no xstate/viz:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-3.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="A máquina catsApp com idle, loading, success, error e cant_retry." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig3-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig3-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig3-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig3-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="222" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text></svg><figcaption><b>Fig. 3</b> Os cinco estados, ainda sem transições entre eles.</figcaption></figure>

Não se preocupe caso você esqueça de algum estado da primeira vez, aos poucos e com prática você vai pegando maldade e vai conseguir ser mais assertivo em quais estados sua aplicação ou seu componente deve ter. Alterar caso precise é mais simples do que parece, você pode usar o xstate/viz para te ajudar a vizualizar as mudanças e testar todos os fluxos possíveis.

Lembra do nosso diagrama de transição de estados falado no primeiro post dessa série, onde mostramos que começando em um estado A ⇒ um vento X aconteceu ⇒ vamos para um estado B ? O próximo passo é definir quais eventos dentro do seu sistema força uma transição de estado. Exemplo, quando estamos no estado inicial (**idle)** podemos dizer que o evento **LOAD_NEW_PICTURE** força uma transição para o estado **loading** ou seja:

- **idle ⇒ LOAD_NEW_PICTURE ⇒ loading**
- **loading ⇒ ON_DONE ⇒ sucess**
- **loading ⇒ ON_ERROR ⇒ error**
- **success ⇒ LOAD_NEW_PICTURE ⇒ loading**
- **error ⇒ RETRY ⇒ loading**

Em código ficaria:


```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
    states: {
      idle: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      loading: {
        on: {
          ON_DONE: 'success',
          ON_ERROR: 'error'  
        }
      },
      success: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      error: {
        on: {
          RETRY: 'loading'
        }
      },
      cant_retry: {}
    }
  });
```

e no xstate/viz:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-4.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="A máquina catsApp com os seus eventos." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig4-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig4-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig4-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig4-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="222" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="340.8" y="187" width="68.4" height="24" fill="#FFC400"/><text x="375" y="203" font-size="12" fill="#000" text-anchor="middle" font-weight="600">ON_DONE</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="122.2" y="304" width="75.6" height="24" fill="#FFC400"/><text x="160" y="320" font-size="12" fill="#000" text-anchor="middle" font-weight="600">ON_ERROR</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text></svg><figcaption><b>Fig. 4</b> Eventos levam a máquina de um estado para outro. Nada leva para cant_retry ainda.</figcaption></figure>

Vizualizar seu código é muito interessante, no exemplo acima, podemos ver nitidamente qual evento leva a aplicação para outro estado e todos os fluxos possíveis. E inclusive furos no sistema, veja como o estado cant_retry nunca acontecerá pois nenhum evento força uma transição até ele 🤷‍♂️ mas calma, nós vamos chegar lá.

### Context

Context é uma feature da lib Xstate que ter permite salvar contextos dinâmicos dependendo do estado que sua aplicação está. Context nesse caso é o nosso famoso estado como estamos acostumados a usar com outras libs como Redux, Mobx, Context Api no caso de usar com React, ou até mesmo um simples componente state.

Nesse caso, nosso contexto será a nossa foto atual para ser exibida e a quantidade de vezes que o usuário tentou buscar uma nova foto em caso de erros, precisamos iniciar nossa machine com o contexto inicial, o código então ficaria dessa forma:

```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
	  context: {
	    currentImageUrl: '',
      retryTimes: 0
    },
    states: {
      idle: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      loading: {
        on: {
          ON_DONE: 'success',
          ON_ERROR: 'error'  
        }
      },
      success: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      error: {
        on: {
          RETRY: 'loading'
        }
      },
      cant_retry: {}
    }
  });
```

Perceba que nesse caso, não temos nenhuma alteração nos estados da aplicação. Mas no xstate/viz se você abrir a aba chamada `State` você pode ver que ele te mostra qual o estado atual da aplicação e qual os valores do contexto naquele momento.

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-5.png"><svg class="fig-plate" viewBox="0 0 600 360" role="img" aria-label="A aba State no xstate/viz, mostrando o value idle e o contexto." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig5-grid" width="50" height="360" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="360" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig5-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig5-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="360" fill="url(#fig5-grid)"/><rect x="30" y="30" width="540" height="300" fill="none" stroke="#000" stroke-width="2"/><rect x="30" y="30" width="150" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="56.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">DEFINITION</text><rect x="180" y="30" width="150" height="44" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="255" y="56.55" font-size="13" fill="#ECECE7" text-anchor="middle" font-weight="600">STATE</text><rect x="330" y="30" width="150" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="405" y="56.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">EVENTS</text><text x="56" y="112" font-size="16" fill="#000" text-anchor="start" font-weight="400">{</text><text x="78" y="140" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;value&quot;: &quot;idle&quot;,</text><text x="78" y="168" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;context&quot;: {</text><text x="100" y="196" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;currentImageUrl&quot;: &quot;&quot;,</text><text x="100" y="224" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;retryTimes&quot;: 0</text><text x="78" y="252" font-size="16" fill="#000" text-anchor="start" font-weight="400">}</text><text x="56" y="280" font-size="16" fill="#000" text-anchor="start" font-weight="400">}</text><rect x="66" y="148" width="290" height="116" fill="none" stroke="#FFC400" stroke-width="4"/></svg><figcaption><b>Fig. 5</b> A aba State mostra o estado atual e o seu contexto.</figcaption></figure>

### Trabalhando com ações assíncronas 

Em qualquer aplicação sempre teremos ações que são assíncronas e os resultados dessas ações podem ou não resultar em uma transição de estado. Usando Xstate chamamos isso de Services, e chamar um serviço é tão fácil e declarativo quanto qualquer outro conceito.

No nosso exemplo, o serviço será uma promise que vai fazer o request para buscar uma nova foto. O resultado dessa promise, se com sucesso ou erro gerara transições de estados. Pensando em um fluxo de dados quando a aplicação sai do estado de ocioso(idle) para loading é nesse momento que devemos então fazer nosso request. Preste bem atenção no estado de loading no proximo exemplo:


```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
	  context: {
	    currentImageUrl: undefined,
      retryTimes: 0
    },
    states: {
      idle: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      loading: {
        invoke: {
	        src: 'fetchNewPicture',
          onDone: 'success',
          onError: 'error'
        }
      },
      success: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      error: {
        on: {
          RETRY: 'loading'
        }
      },
      cant_retry: {}
    }
  }, {
   services: {
     fetchNewPicture: () => fetch('') 
   }
  });
```

Substituímos nossos eventos por uma key chamada **invoke,** que recebe nesse exemplo, 3 configurações: 

- **src**:  É uma função que retorna uma promisse. No nosso código estamos passando apenas o nome da função que será chamada  e como segundo parâmetro da função **Machine**, passamos um objeto com a key **services** que nada mais é que outro objeto com todos os serviços que podem ser chamados.

- **onDone**: Qual o próximo estado vamos redirecionar nossa machine se tudo ocorrer bem.

- **onError**: Qual o próximo estado vamos redirecionar nossa machine se algum erro acontecer.

Vale lembrar que um serviço pode ser uma promisse, observables, callback ou outra machine.

A vizualização do nosso código ficaria assim:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-6.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="A máquina catsApp com loading invocando o fetchNewPicture." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig6-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig6-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig6-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig6-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text></svg><figcaption><b>Fig. 6</b> loading invoca o fetchNewPicture. Os eventos done e error dele substituem ON_DONE e ON_ERROR.</figcaption></figure>

Da pra perceber que o viz coloca invoke / nome do serviço dentro da quadradinho que representa o estado atual e também o nome do serviço dentro de um parênteses nos eventos simbolizando que aquele evento está relacionado ao serviço chamado.

### Actions

Actions são funções do tipo fire-and-forget, ou seja, funções  que não geram uma transição de estados. As actions porém, são muito usadas para rodar qualquer tipo de side effect que podem atualizar nosso contexto.

No nosso exemplo, quando a promisse que busca uma nova foto retorna precisamos chamar uma action para atualizar o valor do nosso contexto currentImageUrl.

Qualquer transição de estado dentro do Xstate pode receber apenas uma string com o nome do novo estado ou um objeto de configuração, onde passamos o target que representa o próximo estado e outras configurações como por exemplo, uma action. Nesse caso vamos alterar nosso invoke objeto para:

```js
invoke: {
  src: 'fetchNewPicture',
  onDone: {
    target: 'success',
    actions: ['setCurrentImageUrl']
  },
  onError: 'error'
}
```

Perceba que passamos apenas uma string que é referência para uma função action, também vamos passar a action no segundo parametro da função Machine, dessa forma, eu acredito que fica mais simples de ler nossa machine. O código final ficaria assim:


```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
	  context: {
	    currentImageUrl: undefined,
      retryTimes: 0
    },
    states: {
      idle: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      loading: {
        invoke: {
	        src: 'fetchNewPicture',
          onDone: {
				    target: 'success',
				    actions: ['setCurrentImageUrl']
				  },
          onError: 'error'
        }
      },
      success: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      error: {
        on: {
          RETRY: 'loading'
        }
      },
      cant_retry: {}
    }
  }, {
   services: {
     fetchNewPicture: () => fetch('')
   },
   actions: {
     setCurrentImageUrl: (context, event) => ({
       currentImageUrl: event.data.imageUrl
     })
   }
  });
```

Uma action recebe por parâmetro, o contexto atual e um event, esse event nada mais é do que o retorno do serviço, como nosso serviço nesse caso é uma promisse, nosso event será o retorno dela. Caso nosso serviço fosse um callback por ex, esse event seria a chamada do callback com qualquer informação adicional que o serviço queira passar para a action.

A vizualização do código ficaria assim:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-7.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="A máquina catsApp com a action setCurrentImageUrl." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig7-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig7-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig7-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig7-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text><text x="298" y="236" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / setCurrentImageUrl</text></svg><figcaption><b>Fig. 7</b> Uma action aparece embaixo do evento que a executa, como do / setCurrentImageUrl.</figcaption></figure>

Perceba que o Viz coloca uma lista de ações que acontecem quando um evento é disparado com do / nome da action bem abaixo da representação visual de um evento.

Seguindo nosso exemplo, sempre que a promisse retornar um erro e o usuário envia o evento RETRY devemos incrementar o valor de retryTimes no nosso contexto,  também devemos resetar esse valor caso a promisse retorne com sucesso. Nesse caso, vamos adiconar uma action quando chamamos o evento RETRY e outra quando a promisse retorna com sucesso:


```js

const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
	  context: {
	    currentImageUrl: undefined,
      retryTimes: 0
    },
    states: {
      idle: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      loading: {
        invoke: {
	        src: 'fetchNewPicture',
          onDone: {
				    target: 'success',
				    actions: ['setCurrentImageUrl', 'resetRetryTimes']
				  },
          onError: 'error'
        }
      },
      success: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      error: {
        on: {
          RETRY: {
            target: 'loading'
            actions: ['incrementRetryTimes']
          }
        }
      },
      cant_retry: {}
    }
  }, {
   services: {
     fetchNewPicture: () => fetch('')
   },
   actions: {
     setCurrentImageUrl: (context, event) => ({
       currentImageUrl: event.data.imageUrl
     }),
     resetRetryTimes: () => ({ retryTimes: 0 }),
     incrementRetryTimes: (context) => ({
       retryTimes:  context.retryTimes + 1
     })
   }
  });
```

A vizualização do código ficaria assim:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-8.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="A máquina catsApp com as actions incrementRetryTimes e resetRetryTimes." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig8-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig8-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig8-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig8-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text><text x="298" y="236" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / setCurrentImageUrl</text><text x="298" y="251" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / resetRetryTimes</text><text x="312" y="324" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / incrementRetryTimes</text></svg><figcaption><b>Fig. 8</b> RETRY incrementa o retryTimes, e um fetch com sucesso zera o valor.</figcaption></figure>

Agora você já sabe reconhecer quando uma action é chamada apenas olhando a vizualização do código 🚀.

### Guards

Guards são usados para garantir que uma transição de estado que depende de alguma regra de negocio seja feita com segurança, usando o nosso exemplo, quando a promisse que busca uma nova foto retorna um erro, o usuário pode tentar buscar novamente por 3 vezes. Ao tentar 3 vezes e sem sucesso, o usuário é então redirecionado para um estado onde ele não pode mais tentar buscar uma nova foto.

Para fazer isso acontecer iremos usar os guards, o jeito de configurar um guard é bem simples, no nosso caso, o evento RETRY vai conter duas possíveis branchs:

```js
  error: {
      on: {
        RETRY: [
        {
          target: 'loading',
          actions: ['incrementRetryTimes']
        }, 
        {
          target: 'cant_retry'
        }
       ]
      }
    }
```


Nesse caso nada acontece, pois ainda não adicionamos o nosso guard, para adicionar um ou mais guards basta colocar uma key cond na branch que deve ser redirecionada apenas se o guard retornar true. As branchs são sempre lidas por ordem que foram declaradas, ou seja, nesse caso vamos colocar nosso guard na primeira branch, caso o retorno do guard seja falso iremos então para a próxima opção que vai então forçar uma transição de estado para o estado cant_retry,  nosso código ficaria assim:

```js
  error: {
      on: {
        RETRY: [
        {
          target: 'loading',
          actions: ['incrementRetryTimes'],
          cond: 'canRetry'
        }, 
        {
          target: 'cant_retry'
        }
       ]
      }
    },
```

Novamente usamos a string para referenciar ao nome da função guard que estará no segundo parâmetro do método Machine, código final ficaria assim:

```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
	  context: {
	    currentImageUrl: undefined,
      retryTimes: 0 
    },
    states: {
      idle: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      loading: {
        invoke: {
	        src: 'fetchNewPicture',
          onDone: {
				    target: 'success',
				    actions: ['setCurrentImageUrl', 'resetRetryTimes']
				  },
          onError: 'error'
        }
      },
      success: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      error: {
        on: {
         RETRY: [
	        {
	          target: 'loading',
	          actions: ['incrementRetryTimes'],
	          cond: 'canRetry'
	        }, 
	        {
	          target: 'cant_retry'
	        }
	       ]
        }
      },
      cant_retry: {}
    }
  }, {
   services: {
     fetchNewPicture: () => fetch('')
   },
   actions: {
     setCurrentImageUrl: (context, event) => ({
       currentImageUrl: event.data.imageUrl
     }),
     resetRetryTimes: () => ({ retryTimes: 0 }),
     incrementRetryTimes: (context) => ({
       retryTimes:  context.retryTimes + 1
     })
   },
   guards: {
     canRetry: (context) => context.retryTimes <= 3
   }
  });
```

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-9.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="A máquina catsApp com o guard canRetry no RETRY." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig9-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig9-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig9-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig9-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text><text x="298" y="236" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / setCurrentImageUrl</text><text x="298" y="251" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / resetRetryTimes</text><rect x="306" y="308" width="75.6" height="24" fill="#5FC9A6"/><text x="343.8" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">canRetry</text><text x="391.6" y="324" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / incrementRetryTimes</text><path d="M290,403 H426" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="331" y="373" width="54" height="24" fill="#FFC400"/><text x="358" y="389" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text></svg><figcaption><b>Fig. 9</b> RETRY tem dois caminhos: volta para loading enquanto o guard canRetry for true, senão vai para cant_retry.</figcaption></figure>


Perceba que agora nosso estado cant_retry tem uma ligação com o evento Retry, e nós temos dois eventos Retry que representam por ordem as branchs que declaramos. Perceba também que a primeira branch dentro do evento tem um array de guards e os nomes dessas condições, um guard fica verde em caso retorne true e vermelho em caso retorne false representando que aquele evento não vai acontecer.

### Type final

Estados do tipo final, representam que aquela machine está terminada, ou seja, nenhum evento ou transição irá acontecer depois que a machine chegar a esse estado. No nosso exemplo, o estado cant_retry é nosso estado final. Vale lembrar que uma machine não necessariamente precisa ter um estado final.

```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
	  context: {
	    currentImageUrl: '',
      retryTimes: 0
    },
    states: {
      idle: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      loading: {
        invoke: {
	        src: 'fetchNewPicture',
          onDone: {
				    target: 'success',
				    actions: ['setCurrentImageUrl', 'resetRetryTimes']
				  },
          onError: 'error'
        }
      },
      success: {
        on: {
          LOAD_NEW_PICTURE: 'loading'
        }
      },
      error: {
        on: {
         RETRY: [
	        {
	          target: 'loading',
	          actions: ['incrementRetryTimes'],
	          cond: 'canRetry'
	        }, 
	        {
	          target: 'cant_retry'
	        }
	       ]
        }
      },
      cant_retry: {
        type: 'final'
      }
    }
  }, {
   services: {
     fetchNewPicture: () => fetch('')
   },
   actions: {
     setCurrentImageUrl: (context, event) => ({
       currentImageUrl: event.data.imageUrl
     }),
     resetRetryTimes: () => ({ retryTimes: 0 }),
     incrementRetryTimes: (context) => ({
       retryTimes:  context.retryTimes + 1
     })
   },
   guards: {
     canRetry: (context) => context.retryTimes <= 3
   }
  });
```

Bom modelar uma aplicação parece divertido agora, principalmente sabendo que todo o código que escrevemos nessa tarefa é o mesmo código que será usado na aplicação final. No próximo post iremos de fato usar esse codigo e criar nossa aplicação front-end usando react e xstate.

Te vejo lá!
