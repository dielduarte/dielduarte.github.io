---
layout: '../../../../layouts/Post.astro'
title: Continuidade aplicada aos processos de engenharia de software
date: "2024-02-13"
pubDate: "2024-02-13"
description: A continuidade aplicada aos processos de engenharia de software
languageKey: pt-br
languageLink: /en/continuity-applied-to-software-development-processes
socialImage: images/pt-br-continuidade-aplicada-a-processos-de-desenvolvimento-de-software.png
slug: pt-br/continuidade-aplicada-a-processos-de-desenvolvimento-de-software
---

Não faz muito tempo que me tornei líder técnico pela primeira vez em minha carreira e, logo em seguida, também fui considerado staff engineer. Isso mudou tudo, de alguém imerso na programação (ainda porque eu amo isso) para a pessoa que representa a visão técnica de uma equipe e tenta levar o grupo a um lugar melhor, tecnicamente falando.

Me encontro mais frequentemente pensando no futuro e nos processos do que eu estava acostumado, longas discussões com equipes de produto e design, idas e vindas de ideias, Provas de Conceito (POCs) e a coisa mais terrível que todo engenheiro odeia, negociar tempo para trabalhar em débitos técnicos e melhorias.

Tem sido interessante! Aprendi muito, e embora não tenha sido tanto tempo assim nesta posição, já me vi em situações bastante complicadas e tenho pensado muito sobre continuidade a longo prazo. Acho que posso elaborar uma fórmula matemática para provar que a continuidade a longo prazo pode ajudar nos processos de desenvolvimento de software. Isso não seria uma tese de mestrado ou algo assim? Talvez eu devesse voltar à vida acadêmica.

<h2 class="subtitle--separator">Os casos de sucesso e os processos de continuidade ocultos</h2>

Você pode se perguntar, "Por que Diel está falando sobre isso agora?" As situações mais complicadas em que estive relacionam-se à negociação de tempo, e se há algo com que sou obrigado a concordar com os coachs de negócios do YouTube é que o tempo é finito, o recurso mais desejado e caro.

Então, por que algumas áreas têm sucesso e outras não? Não posso simplesmente aceitar que seja apenas porque elas têm tempo para se focar. Sejamos honestos; muitos erros são cometidos ao longo do caminho, mesmo quando se dedica tempo integral a algo, o que pode ser traduzido como "tempo perdido", e nós perdemos muito tempo. O tempo é essencial, mas não é o único fator de sucesso a ser considerado.

Você sabe já sabe onde quero chegar, a continuidade aplicada ao tempo é um fator de sucesso. Dê uma olhada rápida ao seu redor:

- Um produto só oferece novos recursos por causa de um processo contínuo de entrega de novos recursos.
- O mesmo vale para os bugs, espero. O produto continua a arrumar bugs por meio de um processo de resolução contínua de bugs.
- Você mantém todos na empresa alinhados por meio de um processo de manutenção contínua do alinhamento.
- Seu software usa as dependências mais atualizadas por meio do processo contínuo de atualização delas.

Experimente você mesmo:

{A ação desejada é bem-sucedida}, por causa de um processo contínuo de fazer {ação desejada}.

<h2>O gráfico de continuidade e seus surpreendentes efeitos colaterais</h2>

Desmond Tutu disse com sabedoria: "Há apenas uma maneira de comer um elefante: uma mordida de cada vez." Ele quis dizer que tudo que parece assustador, avassalador ou até mesmo impossível pode ser realizado gradualmente, assumindo um pouco de cada vez.

Um pouco de cada vez... continuidade.

Sempre teremos grandes projetos para trabalhar, o que é ótimo. Eu odiaria não ter nenhum problema impactante ou complexo para resolver, o que geralmente se traduz em muito trabalho em muitas frentes diferentes. Como podemos progredir em várias áreas enquanto mantemos um bom ritmo na entrega de novos recursos, melhorias na experiência do usuário/desenvolvedor, manutenção, correção de bugs e mais?

Não estou advogando ter uma equipe que se concentre em todas essas coisas ao mesmo tempo, mas ser crítico e pensar sobre o que pode ser paralelizado, levando em consideração a capacidade da equipe para que possamos ter progresso contínuo e saudável em áreas que terão um impacto positivo, mas nunca seriam priorizadas.

Sua empresa não irá à falência se a equipe levar três semanas a mais para entregar aquele grande recurso e, ainda assim, corrigir alguns bugs e melhorar a experiência do desenvolvedor ao longo do caminho. Mas você só pode começar com pessoas que acreditam que a empresa lhes dá espaço para ter sucesso e apoia um processo sólido e saudável.

<h2>Aplicando a fórmula de continuidade</h2>

<math display="inline">
  <mfrac>
    <msup>
      <mi>Trabalho que precisa ser feito</mi>
    </msup>
    <mn>Tempo disponível/desejado</mn>
  </mfrac>
</math>

Vamos supor que temos um trabalho de migração para fazer, nós iríamos:

- dividir e ter uma compreensão clara do trabalho necessário.
- Aplicar e dividir groupos deste trabalho em cima do tempo disponível ou desejado.

Esta lista de ações nos dá uma linha constante muito chata:

<figure class="fig" data-fig="continuity-applied-to-software-development-processes/graph-1.png"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="Uma linha constante: a mesma quantidade de trabalho a cada etapa." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig1-grid)"/><line x1="70" y1="40" x2="70" y2="340" stroke="#000" stroke-width="2.5"/><line x1="70" y1="340" x2="570" y2="340" stroke="#000" stroke-width="2.5"/><text x="82" y="50" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">trabalho por etapa</text><text x="570" y="364" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="end" font-weight="400">tempo</text><rect x="78" y="250" width="52" height="90" fill="#FFC400"/><rect x="138" y="250" width="52" height="90" fill="#FFC400"/><rect x="198" y="250" width="52" height="90" fill="#FFC400"/><rect x="258" y="250" width="52" height="90" fill="#FFC400"/><rect x="318" y="250" width="52" height="90" fill="#FFC400"/><rect x="378" y="250" width="52" height="90" fill="#FFC400"/><rect x="438" y="250" width="52" height="90" fill="#FFC400"/><rect x="498" y="250" width="52" height="90" fill="#FFC400"/><line x1="70" y1="250" x2="560" y2="250" stroke="#000" stroke-width="2.5"/></svg><figcaption><b>Fig. 1</b> Cada parte do trabalho cabe no tempo disponível, então o progresso é uma linha constante: a mesma mordida a cada etapa.</figcaption></figure>

Ninguém vê o efeito colateral dessa representação visual constante; nós comemos o elefante uma mordida de cada vez. O efeito colateral é que você começará com muito trabalho a ser feito, mas também diminuirá linearmente este número e se aproximará de zero no final. Isso não é como tudo funciona em desenvolvimento de software?

<figure class="fig" data-fig="continuity-applied-to-software-development-processes/graph-2.png"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="O trabalho restante diminuindo uma etapa de cada vez." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig2-grid)"/><line x1="70" y1="40" x2="70" y2="340" stroke="#000" stroke-width="2.5"/><line x1="70" y1="340" x2="570" y2="340" stroke="#000" stroke-width="2.5"/><text x="82" y="50" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">trabalho restante</text><text x="570" y="364" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="end" font-weight="400">tempo</text><rect x="70" y="70" width="60" height="270" fill="rgba(0,0,0,.04)"/><rect x="70" y="70" width="60" height="33.75" fill="#FFC400"/><rect x="130" y="103.75" width="60" height="236.25" fill="none"/><rect x="130" y="103.75" width="60" height="33.75" fill="#FFC400"/><rect x="190" y="137.5" width="60" height="202.5" fill="rgba(0,0,0,.04)"/><rect x="190" y="137.5" width="60" height="33.75" fill="#FFC400"/><rect x="250" y="171.25" width="60" height="168.75" fill="none"/><rect x="250" y="171.25" width="60" height="33.75" fill="#FFC400"/><rect x="310" y="205" width="60" height="135" fill="rgba(0,0,0,.04)"/><rect x="310" y="205" width="60" height="33.75" fill="#FFC400"/><rect x="370" y="238.75" width="60" height="101.25" fill="none"/><rect x="370" y="238.75" width="60" height="33.75" fill="#FFC400"/><rect x="430" y="272.5" width="60" height="67.5" fill="rgba(0,0,0,.04)"/><rect x="430" y="272.5" width="60" height="33.75" fill="#FFC400"/><rect x="490" y="306.25" width="60" height="33.75" fill="none"/><rect x="490" y="306.25" width="60" height="33.75" fill="#FFC400"/><path d="M70,70 H130 V103.75 H190 V137.5 H250 V171.25 H310 V205 H370 V238.75 H430 V272.5 H490 V306.25 H550 V340" fill="none" stroke="#000" stroke-width="2.5"/></svg><figcaption><b>Fig. 2</b> O efeito colateral: o trabalho restante diminui num ritmo constante até acabar.</figcaption></figure>


<h2>Os efeitos colaterais não mensuráveis</h2>

Como tudo que envolve seres humanos, haverá alguns efeitos colaterais que gosto de chamar de não mensuráveis; eles são não mensuráveis porque estamos falando de sentimentos humanos, motivações e crenças.

Pense nisso: se sua equipe vem mencionando e pedindo para trabalhar em uma longa migração que se tornou um problema significativo para a velocidade e qualidade da equipe por anos, isso afetará diretamente a felicidade e motivação da equipe. Não abordar grandes preocupações/projetos como esse pode diminuir drasticamente a confiança da equipe na capacidade da empresa de apoiar um processo sólido e saudável.

Os efeitos colaterais também se estendem além das métricas de produtividade. Isso pode aumentar a inovação e a resolução criativa de problemas aplicando continuidade e devolvendo tempo às equipes, já que elas não estão gastando todo o tempo e energia tentando descobrir como comer o elefante.

No final, todos nós temos um objetivo: produzir com qualidade e mais rápido.