---
layout: '../../../../layouts/Post.astro'
title: Modeling your first application using Statecharts and Xstate
date: "2020-11-22"
pubDate: "2020-11-22"
description: In this and the next posts we will build an application using Statecharts with the help of the Xstate library.
languageKey: en
languageLink: /pt-br/modelando-sua-primeira-aplicacao-com-statecharts-e-xstate
socialImage: images/en-modeling-your-first-application-using-statecharts-and-xstate.png
slug: en/modeling-your-first-application-using-statecharts-and-xstate
---


In this and the next posts we will build an application using Statecharts with the help of the Xstate library. The posts will be broken into 2 parts:

- The post you are reading will cover how to model your application using Statecharts and Xstate/Viz where we'll cover some of the main concepts of Statecharts.
- Writing your application with React and Xstate

Without further ado, let's get to today's post!

Before we start modeling an application, we need to understand a bit more about some of the Statecharts concepts. It's also worth remembering that all examples will be using Xstate, but you don't need any library to start using it today. During the development of the model, we'll cover the following concepts:

- context
- state
- invoke
- actions
- guards

One of the coolest features of Xstate is being able to visualize your code. Today we'll use xstate/viz which will help us create our model. First of all, open the following link: xstate/viz, you'll probably see a page like the image below, it will start with a fetch machine and with the example code on the right side.

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-1.png"><svg class="fig-plate" viewBox="0 0 600 390" role="img" aria-label="xstate/viz with the fetch machine example and its code." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="390" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="390" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="390" fill="url(#fig1-grid)"/><rect x="30" y="30" width="540" height="330" fill="none" stroke="#000" stroke-width="2"/><line x1="30" y1="62" x2="570" y2="62" stroke="#000" stroke-width="2"/><text x="46" y="52" font-size="13" fill="#000" text-anchor="start" font-weight="600">xstate/viz</text><rect x="50" y="90" width="250" height="110" fill="none" stroke="#000" stroke-width="1.5"/><text x="62" y="108" font-size="11" fill="#000" text-anchor="start" font-weight="600">fetch</text><rect x="62" y="140" width="64" height="36" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="94" y="162.2" font-size="12" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><path d="M126,158 H158" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig1-arrow)"/><rect x="162" y="140" width="80" height="36" fill="none" stroke="#000" stroke-width="2.5"/><text x="202" y="162.2" font-size="12" fill="#000" text-anchor="middle" font-weight="400">loading</text><rect x="360" y="62" width="210" height="298" fill="#000" stroke="#000" stroke-width="2"/><text x="376" y="90" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">const fetchMachine =</text><text x="376" y="107" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">Machine({</text><text x="388" y="124" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">id: 'fetch',</text><text x="388" y="141" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">initial: 'idle',</text><text x="388" y="158" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">states: {</text><text x="400" y="175" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">idle: {</text><text x="412" y="192" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">on: {</text><text x="424" y="209" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">FETCH: 'loading'</text><text x="412" y="226" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">}</text><text x="400" y="243" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">},</text><text x="400" y="260" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">loading: {…},</text><text x="388" y="277" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">}</text><text x="376" y="294" font-size="11" fill="#ECECE7" text-anchor="start" font-weight="400">})</text><rect x="489.4" y="324" width="61.199999999999996" height="24" fill="#FFC400"/><text x="520" y="340.2" font-size="12" fill="#000" text-anchor="middle" font-weight="600">UPDATE</text></svg><figcaption><b>Fig. 1</b> xstate/viz draws the machine on the left from the code on the right. Click update after editing the code.</figcaption></figure>

The first thing we'll do is update the code in Xstate/Viz to the code below and click update:

```js
const catsApp = Machine({
    id: 'catsApp',
    initial: 'idle',
    states: {
      idle: {}
    }
  });
```

The code above is the basic code to start a new State Machine. Each state machine receives a unique id, an initial state, and of course, the list of available states. The result will be:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-2.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="The catsApp machine with only the idle state." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig2-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig2-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text></svg><figcaption><b>Fig. 2</b> A new machine with a single state, idle.</figcaption></figure>

The first thing to do is think about which states our application can have. In this example, we'll create an application that, when clicking a button, fetches an image of a kitten from an API. The application will also handle API errors, allowing the user to retry up to 3 consecutive times if the API returns errors.

With this brief description, we can then say that our application will have the following states:

- idle
- loading
- success
- error
- cant_retry

The result in code would look like this:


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

And the result in xstate/viz:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-3.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="The catsApp machine with idle, loading, success, error and cant_retry." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig3-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig3-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig3-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig3-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig3-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="222" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text></svg><figcaption><b>Fig. 3</b> All five states, with no transitions between them yet.</figcaption></figure>

Don't worry if you forget some state the first time. Little by little and with practice, you'll get the hang of it and be more accurate in which states your application or component should have. Changing it if needed is simpler than it seems, you can use xstate/viz to help you visualize the changes and test all possible flows.

Remember our state transition diagram mentioned in the first post of this series, where we showed that starting in state A ⇒ an event X happened ⇒ we go to state B? The next step is to define which events within your system force a state transition. For example, when we're in the initial state (**idle**) we can say that the event **LOAD_NEW_PICTURE** forces a transition to the **loading** state, meaning:

- **idle ⇒ LOAD_NEW_PICTURE ⇒ loading**
- **loading ⇒ ON_DONE ⇒ success**
- **loading ⇒ ON_ERROR ⇒ error**
- **success ⇒ LOAD_NEW_PICTURE ⇒ loading**
- **error ⇒ RETRY ⇒ loading**

In code it would be:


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

and in xstate/viz:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-4.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="The catsApp machine with its events." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig4-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig4-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig4-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig4-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="222" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="340.8" y="187" width="68.4" height="24" fill="#FFC400"/><text x="375" y="203" font-size="12" fill="#000" text-anchor="middle" font-weight="600">ON_DONE</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="122.2" y="304" width="75.6" height="24" fill="#FFC400"/><text x="160" y="320" font-size="12" fill="#000" text-anchor="middle" font-weight="600">ON_ERROR</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig4-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text></svg><figcaption><b>Fig. 4</b> Events move the machine between states. Nothing leads to cant_retry yet.</figcaption></figure>

Visualizing your code is very interesting. In the example above, we can clearly see which event takes the application to another state and all possible flows. And even holes in the system - see how the cant_retry state will never happen because no event forces a transition to it 🤷‍♂️ but don't worry, we'll get there.

### Context

Context is a feature of the Xstate library that allows you to save dynamic contexts depending on the state your application is in. Context in this case is our famous state as we're used to using with other libraries like Redux, Mobx, Context API in the case of using React, or even a simple component state.

In this case, our context will be our current photo to be displayed and the number of times the user has tried to fetch a new photo in case of errors. We need to start our machine with the initial context, so the code would look like this:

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

Notice that in this case, we don't have any changes to the application states. But in xstate/viz if you open the tab called `State` you can see that it shows you the current state of the application and what the context values are at that moment.

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-5.png"><svg class="fig-plate" viewBox="0 0 600 360" role="img" aria-label="The State tab in xstate/viz, showing value idle and the context." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig5-grid" width="50" height="360" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="360" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig5-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig5-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="360" fill="url(#fig5-grid)"/><rect x="30" y="30" width="540" height="300" fill="none" stroke="#000" stroke-width="2"/><rect x="30" y="30" width="150" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="105" y="56.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">DEFINITION</text><rect x="180" y="30" width="150" height="44" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="255" y="56.55" font-size="13" fill="#ECECE7" text-anchor="middle" font-weight="600">STATE</text><rect x="330" y="30" width="150" height="44" fill="none" stroke="#000" stroke-width="2.5"/><text x="405" y="56.55" font-size="13" fill="#000" text-anchor="middle" font-weight="600">EVENTS</text><text x="56" y="112" font-size="16" fill="#000" text-anchor="start" font-weight="400">{</text><text x="78" y="140" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;value&quot;: &quot;idle&quot;,</text><text x="78" y="168" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;context&quot;: {</text><text x="100" y="196" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;currentImageUrl&quot;: &quot;&quot;,</text><text x="100" y="224" font-size="16" fill="#000" text-anchor="start" font-weight="400">&quot;retryTimes&quot;: 0</text><text x="78" y="252" font-size="16" fill="#000" text-anchor="start" font-weight="400">}</text><text x="56" y="280" font-size="16" fill="#000" text-anchor="start" font-weight="400">}</text><rect x="66" y="148" width="290" height="116" fill="none" stroke="#FFC400" stroke-width="4"/></svg><figcaption><b>Fig. 5</b> The State tab shows the current state and its context.</figcaption></figure>

### Working with asynchronous actions

In any application, we'll always have actions that are asynchronous and the results of these actions may or may not result in a state transition. Using Xstate we call this Services, and calling a service is as easy and declarative as any other concept.

In our example, the service will be a promise that will make the request to fetch a new photo. The result of this promise, whether successful or error, will generate state transitions. Thinking about a data flow when the application goes from the idle state to loading, that's the moment we should make our request. Pay close attention to the loading state in the next example:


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

We replaced our events with a key called **invoke**, which receives in this example 3 configurations:

- **src**: It's a function that returns a promise. In our code we're just passing the name of the function that will be called, and as a second parameter to the **Machine** function, we pass an object with the **services** key which is nothing more than another object with all the services that can be called.

- **onDone**: Which next state we'll redirect our machine to if everything goes well.

- **onError**: Which next state we'll redirect our machine to if an error occurs.

It's worth remembering that a service can be a promise, observables, callback, or another machine.

The visualization of our code would look like this:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-6.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="The catsApp machine with loading invoking fetchNewPicture." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig6-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig6-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig6-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig6-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig6-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text></svg><figcaption><b>Fig. 6</b> loading invokes fetchNewPicture. Its done and error events replace ON_DONE and ON_ERROR.</figcaption></figure>

You can see that the viz puts invoke / service name inside the square that represents the current state and also the service name inside parentheses in the events symbolizing that that event is related to the called service.

### Actions

Actions are fire-and-forget type functions, meaning functions that don't generate a state transition. Actions, however, are widely used to run any type of side effect that can update our context.

In our example, when the promise that fetches a new photo returns, we need to call an action to update the value of our currentImageUrl context.

Any state transition within Xstate can receive just a string with the name of the new state or a configuration object, where we pass the target that represents the next state and other configurations like, for example, an action. In this case, we'll change our invoke object to:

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

Notice that we only pass a string that is a reference to an action function. We'll also pass the action in the second parameter of the Machine function. This way, I believe it's simpler to read our machine. The final code would look like this:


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

An action receives as parameters the current context and an event. This event is nothing more than the return of the service. Since our service in this case is a promise, our event will be its return. If our service were a callback for example, this event would be the callback call with any additional information that the service wants to pass to the action.

The code visualization would look like this:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-7.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="The catsApp machine with the setCurrentImageUrl action." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig7-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig7-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig7-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig7-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig7-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text><text x="298" y="236" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / setCurrentImageUrl</text></svg><figcaption><b>Fig. 7</b> An action shows up under the event that runs it, as do / setCurrentImageUrl.</figcaption></figure>

Notice that the Viz puts a list of actions that happen when an event is fired with do / action name right below the visual representation of an event.

Following our example, whenever the promise returns an error and the user sends the RETRY event, we should increment the retryTimes value in our context. We should also reset this value if the promise returns successfully. In this case, we'll add an action when we call the RETRY event and another when the promise returns successfully:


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

The code visualization would look like this:

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-8.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="The catsApp machine with the incrementRetryTimes and resetRetryTimes actions." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig8-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig8-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig8-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig8-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig8-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text><text x="298" y="236" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / setCurrentImageUrl</text><text x="298" y="251" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / resetRetryTimes</text><text x="312" y="324" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / incrementRetryTimes</text></svg><figcaption><b>Fig. 8</b> RETRY increments retryTimes, and a successful fetch resets it.</figcaption></figure>

Now you know how to recognize when an action is called just by looking at the code visualization 🚀.

### Guards

Guards are used to ensure that a state transition that depends on some business rule is done safely. Using our example, when the promise that fetches a new photo returns an error, the user can try to fetch again up to 3 times. After trying 3 times without success, the user is then redirected to a state where they can no longer try to fetch a new photo.

To make this happen we'll use guards. The way to configure a guard is quite simple. In our case, the RETRY event will contain two possible branches:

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


In this case, nothing happens because we haven't added our guard yet. To add one or more guards, just put a cond key in the branch that should only be redirected if the guard returns true. Branches are always read in the order they were declared, meaning in this case we'll put our guard in the first branch. If the guard return is false, we'll then go to the next option which will force a state transition to the cant_retry state. Our code would look like this:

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

Again we use the string to reference the guard function name that will be in the second parameter of the Machine method. The final code would look like this:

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

<figure class="fig" data-fig="modeling-your-first-application-using-statecharts-and-xstate/image-9.png"><svg class="fig-plate" viewBox="0 0 600 470" role="img" aria-label="The catsApp machine with the canRetry guard on RETRY." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig9-grid" width="50" height="470" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="470" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig9-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig9-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="470" fill="url(#fig9-grid)"/><rect x="20" y="20" width="560" height="430" fill="none" stroke="#000" stroke-width="2"/><text x="36" y="46" font-size="15" fill="#000" text-anchor="start" font-weight="600">catsApp</text><line x1="20" y1="58" x2="580" y2="58" stroke="#000" stroke-width="2"/><circle cx="112" cy="103" r="5" fill="#000"/><path d="M117,103 H131" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="135" y="80" width="130" height="46" fill="#1E3BD8" stroke="#000" stroke-width="2.5"/><text x="200" y="109.3" font-size="18" fill="#ECECE7" text-anchor="middle" font-weight="400">idle</text><rect x="110" y="176" width="180" height="80" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="208" font-size="18" fill="#000" text-anchor="middle" font-weight="400">loading</text><text x="200" y="234" font-size="11" fill="#000" text-anchor="middle" font-weight="400">invoke / fetchNewPicture</text><rect x="460" y="192" width="110" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="515" y="221.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">success</text><rect x="110" y="380" width="180" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="200" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">error</text><rect x="430" y="380" width="140" height="46" fill="none" stroke="#000" stroke-width="2.5"/><text x="500" y="409.3" font-size="18" fill="#000" text-anchor="middle" font-weight="400">cant_retry</text><path d="M200,126 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="58.80000000000001" y="138" width="133.2" height="24" fill="#FFC400"/><text x="125.4" y="154" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M290,215 H456" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="309.9" y="173" width="130.2" height="38" fill="#FFC400"/><text x="375" y="189" font-size="12" fill="#000" text-anchor="middle" font-weight="600">done</text><text x="375" y="205" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M515,192 V146 H250 V172" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="316.4" y="134" width="133.2" height="24" fill="#FFC400"/><text x="383" y="150" font-size="12" fill="#000" text-anchor="middle" font-weight="600">LOAD_NEW_PICTURE</text><path d="M160,256 V376" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="94.9" y="297" width="130.2" height="38" fill="#FFC400"/><text x="160" y="313" font-size="12" fill="#000" text-anchor="middle" font-weight="600">error</text><text x="160" y="329" font-size="11" fill="#000" text-anchor="middle" font-weight="400">(fetchNewPicture)</text><path d="M240,380 V260" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="248" y="308" width="54" height="24" fill="#FFC400"/><text x="275" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text><text x="298" y="236" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / setCurrentImageUrl</text><text x="298" y="251" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / resetRetryTimes</text><rect x="306" y="308" width="75.6" height="24" fill="#5FC9A6"/><text x="343.8" y="324" font-size="12" fill="#000" text-anchor="middle" font-weight="600">canRetry</text><text x="391.6" y="324" font-size="11" fill="#000" text-anchor="start" font-weight="400">do / incrementRetryTimes</text><path d="M290,403 H426" fill="none" stroke="#000" stroke-width="2.5" marker-end="url(#fig9-arrow)"/><rect x="331" y="373" width="54" height="24" fill="#FFC400"/><text x="358" y="389" font-size="12" fill="#000" text-anchor="middle" font-weight="600">RETRY</text></svg><figcaption><b>Fig. 9</b> RETRY has two branches: back to loading while the canRetry guard is true, otherwise to cant_retry.</figcaption></figure>


Notice that now our cant_retry state has a connection with the Retry event, and we have two Retry events that represent in order the branches we declared. Notice also that the first branch within the event has an array of guards and the names of these conditions. A guard turns green if it returns true and red if it returns false, representing that that event won't happen.

### Type final

Final type states represent that that machine is finished, meaning no event or transition will happen after the machine reaches this state. In our example, the cant_retry state is our final state. It's worth remembering that a machine doesn't necessarily need to have a final state.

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

Modeling an application seems fun now, especially knowing that all the code we wrote in this task is the same code that will be used in the final application. In the next post, we'll actually use this code and create our front-end application using React and Xstate.

See you there!
