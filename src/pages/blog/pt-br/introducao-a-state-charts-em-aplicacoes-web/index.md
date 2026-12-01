---
layout: '../../../../layouts/Post.astro'
title: Introdução a state charts em aplicações web
date: "2020-11-01"
pubDate: "2020-11-01"
description: Era uma vez um Front-end que não conhecia State Chartse e tinha uma tarefa muito "simples"...
languageKey: pt-br
languageLink: /en/web-development-with-state-charts-intro
socialImage: images/pt-br-introducao-a-state-charts-em-aplicacoes-web.png
slug: pt-br/introducao-a-state-charts-em-aplicacoes-web
---

Era uma vez um Front-end que não conhecia State Charts e tinha uma tarefa muito "simples", construir um componente de input. O  "simples" input para edição de um nome tinha algumas variações de estados:

`inicial`: O input aparece desabilitado, o usuário pode então clicar no ícone de editar. 

`editando`: O input está habilitado para receber o novo valor de nome, o usuário pode então clicar no ícone de salvar.

`salvando`: No lugar dos ícones de editar/salvar mostramos um loading sinalizando que alguma ação assíncrona está acontecendo, nesse caso, estamos salvando o novo valor de nome.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-1.jpeg"><svg class="fig-plate" viewBox="0 0 600 400" role="img" aria-label="O componente de input nos estados initial, editing e saving." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="400" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="400" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="400" fill="url(#fig1-grid)"/><rect x="40" y="64" width="130" height="64" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="102.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">initial</text><rect x="200" y="64" width="290" height="64" fill="#D3D3CC" stroke="#000" stroke-width="2"/><g transform="translate(535,96) rotate(-45)"><rect x="-14" y="-5" width="22" height="10" fill="#000"/><path d="M9,-5L17,0L9,5z" fill="#000"/></g><rect x="40" y="168" width="130" height="64" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="206.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">editing</text><rect x="200" y="168" width="290" height="64" fill="#fff" stroke="#000" stroke-width="2"/><polyline points="523,200 532,209 548,190" fill="none" stroke="#000" stroke-width="3.5"/><rect x="40" y="272" width="130" height="64" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="310.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">saving</text><rect x="200" y="272" width="290" height="64" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="535" cy="304" r="12" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="4 5"/></svg><figcaption><b>Fig. 1</b> O input em cada um dos três estados: desabilitado com o ícone de editar, habilitado com o ícone de salvar, e salvando com um indicador de carregamento.</figcaption></figure>

<h2 class="subtitle--separator"></h2>

Nosso querido Front-end começou a implementação com duas variáveis boleanas:

```js
isEditing = false
isSaving = false
```

E uma função de ***onClick*** que recebia por parametro os valores de `isEditing` e `isSaving`.  Seu pensamento foi: A primeira vez que a função de onClick for chamada, estamos no estado inicial, logo preciso enviar o usuário para o estado de ***editando***:

```js
function onClick(isEditing, isSaving) {
  if(!isEditing && !isSaving) {
    isEditing = true;
  }
}
```

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-2.jpeg"><svg class="fig-plate" viewBox="0 0 600 260" role="img" aria-label="O input no estado initial, com onClick no ícone de editar." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="260" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="260" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="260" fill="url(#fig2-grid)"/><rect x="40" y="130" width="130" height="64" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="105" y="168.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">initial</text><rect x="200" y="130" width="290" height="64" fill="#D3D3CC" stroke="#000" stroke-width="2"/><g transform="translate(535,162) rotate(-45)"><rect x="-14" y="-5" width="22" height="10" fill="#000"/><path d="M9,-5L17,0L9,5z" fill="#000"/></g><rect x="509" y="136" width="52" height="52" fill="none" stroke="#FFC400" stroke-width="4"/><rect x="498.7" y="78" width="72.6" height="24" fill="#FFC400"/><text x="535" y="94.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">onClick</text><path d="M535,103 V132" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig2-arrow)"/></svg><figcaption><b>Fig. 2</b> No estado initial, clicar no ícone de editar chama o onClick.</figcaption></figure>

Ao chegar no estado de edição e sabendo que o usuário poderia novamente clicar no ícone que dessa vez se transformava no ícone para salvar, o mesmo continuou sua implementação adicionando mais um trecho código na função de ***onClick***:

```js
function onClick(isEditing, isSaving) {
  if(!isEditing && !isSaving) {
    isEditing = true;
  }

  if(isEditing) {
    isEditing = false;
    isSaving = true;

    saveName()
     .then(() => {
       isSaving = false;
       isEditing = false;
     })
  }
}
```

O trecho de código adicionado primeiro testa se o usuário está no estado de ***edição***, caso verdadeiro, faz o switch das variáveis para levar o usuário para o estado de ***salvando***, e logo em seguida faz um request na api para salvar o novo valor de nome. Ao receber um retorno da api, resetamos as duas variáveis boleanas para false, pois agora, o usuário não está editando e nem salvando um novo valor, o que supostamente levaria o usuário para o estado ***inicial***.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-3.png"><svg class="fig-plate" viewBox="0 0 600 360" role="img" aria-label="O input indo de editing para saving, e depois de saving para initial." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig3-grid" width="50" height="360" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="360" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig3-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="360" fill="url(#fig3-grid)"/><rect x="30" y="130" width="140" height="80" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="100" y="177" font-size="20" fill="#ECECE7" text-anchor="middle" font-weight="400">editing</text><rect x="230" y="130" width="140" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="300" y="177" font-size="20" fill="#000" text-anchor="middle" font-weight="400">saving</text><rect x="430" y="130" width="140" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="177" font-size="20" fill="#000" text-anchor="middle" font-weight="400">initial</text><path d="M170,170 H226" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig3-arrow)"/><path d="M370,170 H426" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig3-arrow)"/><rect x="173.4" y="88" width="49.2" height="24" fill="#FFC400"/><text x="198" y="104.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">SAVE</text><rect x="373.4" y="88" width="49.2" height="24" fill="#FFC400"/><text x="398" y="104.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">DONE</text></svg><figcaption><b>Fig. 3</b> Clicar em salvar leva o input de editing para saving. Quando o saveName retorna, ele volta para initial.</figcaption></figure>

Não muito confiante na solução, deu a task como terminada e seguiu sua vida.

<h2 class="subtitle--separator"></h2>

...Era uma vez um designer, que esqueceu de trabalhar no estado de erro do "simples" componente de input.

***“Hey dev, Esqueci de um detalhe, não tratamos o estado de erro do input. Quando der erro, volta pro estado de edição por que o cliente pode tentar salvar novamente.”***

Mesmo sabendo que a solução atual não era a ideal, continuou com a mesma implementação para adicionar o estado de erro, agora, ao invés de 2 variáveis boleanas, seriam três:

```js
isEditing = false
isSaving = false
isError = false
```

Essa pequena adição resultou na função de onClick abaixo:

```js
function onClick(isEditing, isSaving, isError) {
  if(!isEditing && !isSaving) {
    isEditing = true;
  }

  if(isEditing) {
    isEditing = false;
    isSaving = true;
    isError = false;

    saveName()
     .then(() => {
       isSaving = false;
       isEditing = false;
     })
     .catch(() => {
       isError = true;
       isSaving = false;
       isEditing = false;
     })
  }
}
```

Task concluida novamente. 
Desconfortável com a solução final, foi pesquisar. Afinal, qual o problema com variáveis boleanas? 

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-4.png"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="Oito combinações de três variáveis booleanas." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig4-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig4-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig4-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig4-grid)"/><rect x="40" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="65" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="93" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="121" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="173" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="198" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="306" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="331" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="439" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="464" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="492" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="520" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="40" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="65" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="93" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="121" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="173" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="198" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="306" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="331" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="439" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="464" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="492" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="520" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><text x="40" y="352" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">isEditing · isSaving · isError</text></svg><figcaption><b>Fig. 4</b> Três booleanos geram oito combinações possíveis. O quadrado preenchido é true.</figcaption></figure>

O problema é que como na imagem acima, apesar de parecer inofensiva e óbvio, 1 variável boleana representa duas variações. O porém que ninguém lembra é que adicionando mais de uma variável, suas variações crescem exponencialmente. Com três variáveis boleanas como no exemplo acima, temos 8 variações.

E aí, você acha que o código acima está preparado para lidar com 8 variações? A resposta infelizmente é: não. Seu código pode parecer simples e estar 99% vunerável a bugs.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-5.jpg"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="Quatro combinações são estados nomeados; as outras quatro estão hachuradas como estados impossíveis." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig5-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig5-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig5-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig5-grid)"/><rect x="40" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="65" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="93" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="121" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><text x="101.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">initial</text><rect x="173" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="198" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><text x="234.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">editing</text><rect x="306" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="331" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><text x="367.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">saving</text><rect x="439" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="464" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="492" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="520" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><text x="500.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="40" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="62" y="228" width="79" height="34" fill="#ECECE7"/><rect x="65" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="93" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="121" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="173" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="195" y="228" width="79" height="34" fill="#ECECE7"/><rect x="198" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="306" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="328" y="228" width="79" height="34" fill="#ECECE7"/><rect x="331" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="439" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="461" y="228" width="79" height="34" fill="#ECECE7"/><rect x="464" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="492" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="520" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><text x="40" y="352" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">isEditing · isSaving · isError</text></svg><figcaption><b>Fig. 5</b> Só quatro combinações são estados reais. As quatro hachuradas nunca deveriam acontecer, mas nada no código impede.</figcaption></figure>

Sabendo disso, podemos fazer diferente, podemos mapear todos os estados em uma constante:

```js
const stateType = {
  'IDLE': 'IDLE',
  'EDITING': 'EDITING',
  'SAVING': 'SAVING',
  'ERROR': 'ERROR'
};
```

Podemos também criar um objeto que nos diga qual o estado atual e qual o próximo estado, exemplo:

```js
 const nextState = {
   [stateType.IDLE]: stateType.EDITING,
   [stateType.EDITING]: stateType.SAVING,
   [stateType.SAVING]: {
     success: stateType.IDLE,
     error: stateType.ERROR
   },
   [stateType.ERROR]: stateType.SAVING
 }
```

Limitaremos então o estado do input para apenas UM estado por vez:

```js
inputState = stateType.IDLE
```

E nossa função de onClick receberia apenas o nosso estado atual por parâmetro, e usando o objecto nextState, saberiamos qual o próximo estado deveríamos mover nosso componente. Exemplo:

```js
function onClick(currentInputState) {
  if(currentInputState === stateType.EDITING) {
     saveName()
     .then(() => currentInputState === nextState[stateType.saving].success)
     .catch(() => currentInputState === nextState[stateType.saving].error)
  } else {
	  currentInputState = nextState[currentInputState];  
  }
}
```

Podemos resumir nossa história em problema e solução:

`Problema:`

Manter o estado usando variáveis condicionais ficou confuso, além de obrigar a tratar todos os edge cases e rezar para que o estado não caísse em possíveis combinações que não foram tratadas.

`Solução:`

Ter um único estado por vez e definir as transições entre estados através de um evento.

<h2 class="subtitle--separator"></h2>

Nossa solução tem um nome: `Finite State Machines`, mas a final oq é Finite State Machines? 

> Uma Máquina de estados finita (Finite State Machines ou FSM) é um modelo matemático usado para representar programas de computadores ou circuitos lógicos. O conceito é concebido como uma máquina abstrata que deve estar em **UM** de um número finito de estados.

source: [https://pt.wikipedia.org/wiki/Máquina_de_estados_finita](https://pt.wikipedia.org/wiki/M%C3%A1quina_de_estados_finita)

Uma forma bem simples de representar FSM é usando um diagrama de transição de estados, onde o conseguimos vizualizar todo o fluxo de transição de estados por exemplo:

***começando em um estado A ⇒ um vento X aconteceu ⇒ vamos para um estado B***

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-6.png"><svg class="fig-plate" viewBox="0 0 600 340" role="img" aria-label="Uma tabela de transição de estados com estados A, B, C e eventos X, Y, Z." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig6-grid" width="50" height="340" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="340" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig6-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig6-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="340" fill="url(#fig6-grid)"/><line x1="60" y1="40" x2="180" y2="104" stroke="#000" stroke-width="1.5"/><rect x="60" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="300" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="420" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="60" y="104" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="104" width="120" height="64" fill="#FFC400" stroke="#000" stroke-width="2"/><text x="240" y="143" font-size="20" fill="#000" text-anchor="middle" font-weight="600">B</text><rect x="300" y="104" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="360" y="142" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="420" y="104" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="480" y="142" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="60" y="168" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="168" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="240" y="206" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="300" y="168" width="120" height="64" fill="#FFC400" stroke="#000" stroke-width="2"/><text x="360" y="207" font-size="20" fill="#000" text-anchor="middle" font-weight="600">C</text><rect x="420" y="168" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="480" y="206" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="60" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="240" y="270" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="300" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="360" y="270" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="420" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="480" y="270" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><text x="240" y="79" font-size="20" fill="#000" text-anchor="middle" font-weight="600">A</text><text x="360" y="79" font-size="20" fill="#000" text-anchor="middle" font-weight="600">B</text><text x="480" y="79" font-size="20" fill="#000" text-anchor="middle" font-weight="600">C</text><text x="120" y="143" font-size="20" fill="#000" text-anchor="middle" font-weight="600">X</text><text x="120" y="207" font-size="20" fill="#000" text-anchor="middle" font-weight="600">Y</text><text x="120" y="271" font-size="20" fill="#000" text-anchor="middle" font-weight="600">Z</text></svg><figcaption><b>Fig. 6</b> Uma tabela de transição de estados. As colunas são o estado atual, as linhas são eventos e cada célula é o próximo estado: em A, o evento X leva para B.</figcaption></figure>

### Finite State Machines? State charts? que confusão!

Quando começamos a estudar mais sobre Finete State Machines vamos sempre nos deparar com um outro nome que é `State Charts`, mas a propósito qual a grande diferença entre eles? 

Como qualquer solução, Finite State Machines por sí só tem alguns problemas, geralmente acabam com um grande número de estados, muitos deles com transições idênticas, tornando muito verboso e de difícil manutenção. Este é o famoso problema conhecido como explosão de estados.

State Charts por sua vez, apareceu pouco tempo depois adicionando soluções para que FSM fossem mais escalável a medida que o seu sistema fosse crescendo e ficando mais complexo. Além de novas ideias para tornar sua vida mais fácil.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-7.png"><svg class="fig-plate" viewBox="0 0 600 400" role="img" aria-label="Conceitos que statecharts adicionam: actions, guards, activities, delayed transitions, compound states e parallel states." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig7-grid" width="50" height="400" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="400" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig7-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig7-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="400" fill="url(#fig7-grid)"/><rect x="40" y="40" width="520" height="90" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="300" y="94.1" font-size="26" fill="#ECECE7" text-anchor="middle" font-weight="400">statecharts</text><rect x="40" y="146" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="124" y="200" font-size="16" fill="#000" text-anchor="middle" font-weight="400">actions</text><rect x="216" y="146" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="300" y="200" font-size="16" fill="#000" text-anchor="middle" font-weight="400">guards</text><rect x="392" y="146" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="476" y="200" font-size="16" fill="#000" text-anchor="middle" font-weight="400">activities</text><rect x="40" y="252" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="124" y="295" font-size="16" fill="#000" text-anchor="middle" font-weight="400">delayed</text><text x="124" y="317" font-size="16" fill="#000" text-anchor="middle" font-weight="400">transitions</text><rect x="216" y="252" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="300" y="295" font-size="16" fill="#000" text-anchor="middle" font-weight="400">compound</text><text x="300" y="317" font-size="16" fill="#000" text-anchor="middle" font-weight="400">states</text><rect x="392" y="252" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="476" y="295" font-size="16" fill="#000" text-anchor="middle" font-weight="400">parallel</text><text x="476" y="317" font-size="16" fill="#000" text-anchor="middle" font-weight="400">states</text></svg><figcaption><b>Fig. 7</b> Statecharts adicionam esses conceitos em cima de máquinas de estados finitos.</figcaption></figure>

Vale lembrar que a ideia foi apresentada há mais de 20 anos atrás, além de ser uma das bases da computação, é usada largamente em hardware embarcados e games! Com o aparecimento da lib Xstate que vamos descobrir no próximo post, o uso na web e pricipalmente usando Javascript está crescendo cada vez mais. Apenas para deixar um gostinho do que vamos ver no próximo artigo e também sobre uma das maiores vantagens de se usar State Charts que é o poder de vizualizar seu código, dá uma olhada como ficaria nosso codigo do componente de input usando Xstate:

[https://xstate.js.org/viz/?gist=d73e129d583ac4a0ba956736e68dbdd2](https://xstate.js.org/viz/?gist=d73e129d583ac4a0ba956736e68dbdd2)

Não se preocupe se não entendeu o código, vamos aprender tudo sobre o uso de Xstate e State Charts em uma aplicação real no próximo artigo!


### Estado? É tipo redux?

Quando trabalhamos com State Charts, os famosos estados não são os estados dinâmicos ou relacionados a dados de uma aplicação e sim em qual cenário de uma possibilidade finita e pré estabelecida uma aplicação está, lembre-se da regra de ouro, uma aplicação pode estar em UM único estado por vez. Exemplo:

Sua aplicação pode estar no estado de loading e ter um contexto `user=null`, em uma próximo momento sua aplicação estaria em um estado de logado e ter um contexto `user={ id: 1, name:  'Diel' }`. Com esse exemplo fica fácil assimilar que o estado como estamos acostumados no Redux ou outras opções são chamados de contexto no mundo dos statecharts.

Te vejo no próximo post, onde vamos aprender a como modelar uma aplicação utilizando State Charts e Xstate.