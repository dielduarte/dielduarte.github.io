---
layout: '../../../../layouts/Post.astro'
title: Web development with state charts intro
date: "2020-11-01"
pubDate: "2020-11-01"
description: Once upon a time a front-end developer that didn't know about state charts was working on a simple task...
languageKey: en
languageLink: /pt-br/introducao-a-state-charts-em-aplicacoes-web
socialImage: images/en-web-development-with-state-charts-intro.png
slug: en/web-development-with-state-charts-intro
---

Once upon a time, there was a Front-end developer who didn't know about State Charts and had a very "simple" task: build an input component. The "simple" input for editing a name had a few state variations:

`initial`: The input appears disabled, the user can click on the edit icon.

`editing`: The input is enabled to receive the new name value, the user can then click on the save icon.

`saving`: Instead of the edit/save icons, we show a loading indicator signaling that some asynchronous action is happening - in this case, we're saving the new name value.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-1.jpeg"><svg class="fig-plate" viewBox="0 0 600 400" role="img" aria-label="The input component in its initial, editing and saving states." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="400" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="400" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="400" fill="url(#fig1-grid)"/><rect x="40" y="64" width="130" height="64" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="102.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">initial</text><rect x="200" y="64" width="290" height="64" fill="#D3D3CC" stroke="#000" stroke-width="2"/><g transform="translate(535,96) rotate(-45)"><rect x="-14" y="-5" width="22" height="10" fill="#000"/><path d="M9,-5L17,0L9,5z" fill="#000"/></g><rect x="40" y="168" width="130" height="64" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="206.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">editing</text><rect x="200" y="168" width="290" height="64" fill="#fff" stroke="#000" stroke-width="2"/><polyline points="523,200 532,209 548,190" fill="none" stroke="#000" stroke-width="3.5"/><rect x="40" y="272" width="130" height="64" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="310.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">saving</text><rect x="200" y="272" width="290" height="64" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="535" cy="304" r="12" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="4 5"/></svg><figcaption><b>Fig. 1</b> The input in each of its three states: disabled with an edit icon, enabled with a save icon, and saving with a loading indicator.</figcaption></figure>

<h2 class="subtitle--separator"></h2>

Our dear Front-end developer started the implementation with two boolean variables:

```js
isEditing = false
isSaving = false
```

And an ***onClick*** function that received `isEditing` and `isSaving` as parameters. Their thinking was: The first time the onClick function is called, we're in the initial state, so I need to send the user to the ***editing*** state:

```js
function onClick(isEditing, isSaving) {
  if(!isEditing && !isSaving) {
    isEditing = true;
  }
}
```

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-2.jpeg"><svg class="fig-plate" viewBox="0 0 600 260" role="img" aria-label="The input in its initial state, with onClick on the edit icon." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="260" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="260" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="260" fill="url(#fig2-grid)"/><rect x="40" y="130" width="130" height="64" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="105" y="168.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">initial</text><rect x="200" y="130" width="290" height="64" fill="#D3D3CC" stroke="#000" stroke-width="2"/><g transform="translate(535,162) rotate(-45)"><rect x="-14" y="-5" width="22" height="10" fill="#000"/><path d="M9,-5L17,0L9,5z" fill="#000"/></g><rect x="509" y="136" width="52" height="52" fill="none" stroke="#FFC400" stroke-width="4"/><rect x="498.7" y="78" width="72.6" height="24" fill="#FFC400"/><text x="535" y="94.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">onClick</text><path d="M535,103 V132" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig2-arrow)"/></svg><figcaption><b>Fig. 2</b> In the initial state, clicking the edit icon calls onClick.</figcaption></figure>

When reaching the editing state and knowing that the user could click again on the icon (which now transforms into the save icon), they continued the implementation by adding another piece of code to the ***onClick*** function:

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

The added code first checks if the user is in the ***editing*** state. If true, it switches the variables to move the user to the ***saving*** state, and then makes an API request to save the new name value. When receiving a response from the API, we reset both boolean variables to false, since now the user is neither editing nor saving a new value, which supposedly would move the user to the ***initial*** state.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-3.png"><svg class="fig-plate" viewBox="0 0 600 360" role="img" aria-label="The input going from editing to saving, then from saving to initial." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig3-grid" width="50" height="360" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="360" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig3-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="360" fill="url(#fig3-grid)"/><rect x="30" y="130" width="140" height="80" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="100" y="177" font-size="20" fill="#ECECE7" text-anchor="middle" font-weight="400">editing</text><rect x="230" y="130" width="140" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="300" y="177" font-size="20" fill="#000" text-anchor="middle" font-weight="400">saving</text><rect x="430" y="130" width="140" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="177" font-size="20" fill="#000" text-anchor="middle" font-weight="400">initial</text><path d="M170,170 H226" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig3-arrow)"/><path d="M370,170 H426" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig3-arrow)"/><rect x="173.4" y="88" width="49.2" height="24" fill="#FFC400"/><text x="198" y="104.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">SAVE</text><rect x="373.4" y="88" width="49.2" height="24" fill="#FFC400"/><text x="398" y="104.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">DONE</text></svg><figcaption><b>Fig. 3</b> Clicking save moves the input from editing to saving. When saveName returns, it goes back to initial.</figcaption></figure>

Not very confident in the solution, they marked the task as done and moved on.

<h2 class="subtitle--separator"></h2>

...Once upon a time, there was a designer who forgot to work on the error state of the "simple" input component.

***"Hey dev, I forgot a detail, we didn't handle the input's error state. When there's an error, go back to the editing state because the client can try to save again."***

Even knowing the current solution wasn't ideal, they continued with the same implementation to add the error state. Now, instead of 2 boolean variables, there would be three:

```js
isEditing = false
isSaving = false
isError = false
```

This small addition resulted in the onClick function below:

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

Task completed again.
Uncomfortable with the final solution, they went to research. After all, what's the problem with boolean variables?

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-4.png"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="Eight combinations of three boolean variables." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig4-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig4-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig4-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig4-grid)"/><rect x="40" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="65" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="93" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="121" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="173" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="198" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="306" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="331" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="439" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="464" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="492" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="520" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="40" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="65" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="93" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="121" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="173" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="198" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="306" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="331" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="439" y="190" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="464" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="492" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="520" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><text x="40" y="352" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">isEditing · isSaving · isError</text></svg><figcaption><b>Fig. 4</b> Three booleans give eight possible combinations. A filled square is true.</figcaption></figure>

The problem is, as shown in the image above, although it seems harmless and obvious, 1 boolean variable represents two variations. The catch that nobody remembers is that by adding more variables, variations grow exponentially. With three boolean variables as in the example above, we have 8 variations.

So, do you think the code above is prepared to handle 8 variations? The answer unfortunately is: no. Your code may seem simple and be 99% vulnerable to bugs.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-5.jpg"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="Four combinations are named states; the other four are hatched as impossible states." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig5-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig5-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig5-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig5-grid)"/><rect x="40" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="65" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="93" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="121" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><text x="101.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">initial</text><rect x="173" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="198" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><text x="234.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">editing</text><rect x="306" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="331" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><text x="367.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">saving</text><rect x="439" y="50" width="123" height="130" fill="none" stroke="#000" stroke-width="2.5"/><rect x="464" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="492" y="96" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="520" y="96" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><text x="500.5" y="152" font-size="15" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="40" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="62" y="228" width="79" height="34" fill="#ECECE7"/><rect x="65" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="93" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="121" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="173" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="195" y="228" width="79" height="34" fill="#ECECE7"/><rect x="198" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="226" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="254" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="306" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="328" y="228" width="79" height="34" fill="#ECECE7"/><rect x="331" y="236" width="18" height="18" fill="none" stroke="#000" stroke-width="2"/><rect x="359" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="387" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="439" y="190" width="123" height="130" fill="url(#fig5-hatch)" stroke="#000" stroke-width="2.5"/><rect x="461" y="228" width="79" height="34" fill="#ECECE7"/><rect x="464" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="492" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><rect x="520" y="236" width="18" height="18" fill="#000" stroke="#000" stroke-width="2"/><text x="40" y="352" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">isEditing · isSaving · isError</text></svg><figcaption><b>Fig. 5</b> Only four combinations are real states. The hatched four should never happen, but nothing in the code stops them.</figcaption></figure>

Knowing this, we can do it differently. We can map all states in a constant:

```js
const stateType = {
  'IDLE': 'IDLE',
  'EDITING': 'EDITING',
  'SAVING': 'SAVING',
  'ERROR': 'ERROR'
};
```

We can also create an object that tells us the current state and the next state, for example:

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

We then limit the input state to only ONE state at a time:

```js
inputState = stateType.IDLE
```

And our onClick function would receive only our current state as a parameter, and using the nextState object, we would know which state we should move our component to. Example:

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

We can summarize our story in problem and solution:

`Problem:`

Maintaining state using conditional variables became confusing, besides requiring handling all edge cases and praying that the state wouldn't fall into possible combinations that weren't handled.

`Solution:`

Have a single state at a time and define transitions between states through an event.

<h2 class="subtitle--separator"></h2>

Our solution has a name: `Finite State Machines`, but what exactly is Finite State Machines?

> A Finite State Machine (FSM) is a mathematical model used to represent computer programs or logic circuits. The concept is conceived as an abstract machine that must be in **ONE** of a finite number of states.

source: [https://en.wikipedia.org/wiki/Finite-state_machine](https://en.wikipedia.org/wiki/Finite-state_machine)

A very simple way to represent FSM is using a state transition diagram, where we can visualize the entire state transition flow, for example:

***starting in state A ⇒ an event X happened ⇒ we go to state B***

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-6.png"><svg class="fig-plate" viewBox="0 0 600 340" role="img" aria-label="A state transition table with states A, B, C and events X, Y, Z." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig6-grid" width="50" height="340" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="340" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig6-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig6-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="340" fill="url(#fig6-grid)"/><line x1="60" y1="40" x2="180" y2="104" stroke="#000" stroke-width="1.5"/><rect x="60" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="300" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="420" y="40" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="60" y="104" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="104" width="120" height="64" fill="#FFC400" stroke="#000" stroke-width="2"/><text x="240" y="143" font-size="20" fill="#000" text-anchor="middle" font-weight="600">B</text><rect x="300" y="104" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="360" y="142" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="420" y="104" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="480" y="142" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="60" y="168" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="168" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="240" y="206" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="300" y="168" width="120" height="64" fill="#FFC400" stroke="#000" stroke-width="2"/><text x="360" y="207" font-size="20" fill="#000" text-anchor="middle" font-weight="600">C</text><rect x="420" y="168" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="480" y="206" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="60" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><rect x="180" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="240" y="270" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="300" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="360" y="270" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><rect x="420" y="232" width="120" height="64" fill="none" stroke="#000" stroke-width="2"/><text x="480" y="270" font-size="20" fill="rgba(0,0,0,.55)" text-anchor="middle" font-weight="400">·</text><text x="240" y="79" font-size="20" fill="#000" text-anchor="middle" font-weight="600">A</text><text x="360" y="79" font-size="20" fill="#000" text-anchor="middle" font-weight="600">B</text><text x="480" y="79" font-size="20" fill="#000" text-anchor="middle" font-weight="600">C</text><text x="120" y="143" font-size="20" fill="#000" text-anchor="middle" font-weight="600">X</text><text x="120" y="207" font-size="20" fill="#000" text-anchor="middle" font-weight="600">Y</text><text x="120" y="271" font-size="20" fill="#000" text-anchor="middle" font-weight="600">Z</text></svg><figcaption><b>Fig. 6</b> A state transition table. Columns are the current state, rows are events, and a cell is the next state: in A, event X leads to B.</figcaption></figure>

### Finite State Machines? State charts? What's the difference?

When we start studying more about Finite State Machines, we will always come across another name which is `State Charts`, but what's the big difference between them?

Like any solution, Finite State Machines by themselves have some problems. They generally end up with a large number of states, many of them with identical transitions, making it very verbose and difficult to maintain. This is the famous problem known as state explosion.

State Charts, in turn, appeared shortly after, adding solutions so that FSM would be more scalable as your system grows and becomes more complex. Along with new ideas to make your life easier.

<figure class="fig" data-fig="web-development-with-state-charts-intro/image-7.png"><svg class="fig-plate" viewBox="0 0 600 400" role="img" aria-label="Concepts that statecharts add: actions, guards, activities, delayed transitions, compound states and parallel states." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig7-grid" width="50" height="400" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="400" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig7-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig7-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="400" fill="url(#fig7-grid)"/><rect x="40" y="40" width="520" height="90" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="300" y="94.1" font-size="26" fill="#ECECE7" text-anchor="middle" font-weight="400">statecharts</text><rect x="40" y="146" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="124" y="200" font-size="16" fill="#000" text-anchor="middle" font-weight="400">actions</text><rect x="216" y="146" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="300" y="200" font-size="16" fill="#000" text-anchor="middle" font-weight="400">guards</text><rect x="392" y="146" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="476" y="200" font-size="16" fill="#000" text-anchor="middle" font-weight="400">activities</text><rect x="40" y="252" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="124" y="295" font-size="16" fill="#000" text-anchor="middle" font-weight="400">delayed</text><text x="124" y="317" font-size="16" fill="#000" text-anchor="middle" font-weight="400">transitions</text><rect x="216" y="252" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="300" y="295" font-size="16" fill="#000" text-anchor="middle" font-weight="400">compound</text><text x="300" y="317" font-size="16" fill="#000" text-anchor="middle" font-weight="400">states</text><rect x="392" y="252" width="168" height="96" fill="none" stroke="#000" stroke-width="2.5"/><text x="476" y="295" font-size="16" fill="#000" text-anchor="middle" font-weight="400">parallel</text><text x="476" y="317" font-size="16" fill="#000" text-anchor="middle" font-weight="400">states</text></svg><figcaption><b>Fig. 7</b> Statecharts add these concepts on top of finite state machines.</figcaption></figure>

It's worth remembering that the idea was presented over 20 years ago, besides being one of the foundations of computing, it's widely used in embedded hardware and games! With the appearance of the Xstate library that we'll discover in the next post, usage on the web and especially with JavaScript is growing more and more. Just to give you a taste of what we'll see in the next article and also about one of the biggest advantages of using State Charts which is the power to visualize your code, take a look at how our input component code would look using Xstate:

[https://xstate.js.org/viz/?gist=d73e129d583ac4a0ba956736e68dbdd2](https://xstate.js.org/viz/?gist=d73e129d583ac4a0ba956736e68dbdd2)

Don't worry if you didn't understand the code, we'll learn everything about using Xstate and State Charts in a real application in the next article!


### State? Is it like Redux?

When we work with State Charts, the famous states are not the dynamic states or data-related states of an application, but rather which scenario of a finite and pre-established possibility an application is in. Remember the golden rule: an application can be in ONE single state at a time. Example:

Your application can be in the loading state and have a context `user=null`, at the next moment your application would be in a logged-in state and have a context `user={ id: 1, name: 'Diel' }`. With this example, it's easy to understand that the state as we're used to in Redux or other options is called context in the world of statecharts.

See you in the next post, where we'll learn how to model an application using State Charts and Xstate.
