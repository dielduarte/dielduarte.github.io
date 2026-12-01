---
layout: '../../../../layouts/Post.astro'
title: Continuity Applied to software development processes
date: "2024-02-13"
pubDate: "2024-02-13"
description: The case for continuity applied to software engineering processes
languageKey: en
languageLink: /pt-br/continuidade-aplicada-a-processos-de-desenvolvimento-de-software
socialImage: images/en-continuity-applied-to-software-development-processes.png
slug: en/continuity-applied-to-software-development-processes
---

It wasn't long ago that I became a tech lead for the first time in my career, and right after, I was also considered a Staff engineer. That changed everything, from the person deep into coding (still cause I love it) to the person who represents the technical vision of a team and tries to move the group to a better place, technically speaking. 

I find myself into future and process thinking more often than I was used to, long discussions with product and design teams, back and forth on ideas, POCs, and the most terrible thing every engineer hates, fighting and negotiating time to work on technical debt and improvements.

It has been interesting! I've learned a ton, and although it has not been that long in this position, I've been exposed to quite some tricky situations already and have been thinking a lot about long-term continuity. I think I can come up with a math formula to prove that long-term continuity can help with software development processes. Isn't this a master's thesis or something? Perhaps I should return to academic life. 

<h2 class="subtitle--separator">The success cases and the hidden continuity processes</h2>

You might wonder, "Why is Diel talking about this now?" The most tricky situations I have been in are related to negotiating time, and if there is something I am obligated to agree with YouTube business coaches that time is finite, the most wanted and expensive resource.

So why do some areas have success and others don't? I can't simply accept it is only because they have the time to focus. Let's be honest; many mistakes are made along the way, even when focusing full-time on something, which can be translated to "lost time," and we lost a lot of time. Time is essential, but not the only success factor to take in.

You know where my hunting is, hence the article title. Continuity applied on top of time is a success factor. Take a quick look around you:

- A product only delivers new features because of a process of continuing to deliver new features
- Same for bugs, I hope. The product keeps up with bugs because of a process of continuing to solve bugs
- You keep everyone in the company aligned because of a process of continuing to keep everyone aligned.
- Your software uses the most updated dependencies because of the process of continuing to update them.

Try it yourself:

{The desired action is successful}, because of a process of continuing doing {desired action}


<h2>The boring continuity graph and its surprising side effects</h2>

Desmond Tutu wisely said, "There is only one way to eat an elephant: a bite at a time." He meant that everything that seems daunting, overwhelming, or even impossible can be accomplished gradually by taking on a little at a time.

A little at a time... continuity. 

We will always have big projects to work on, which is excellent. I would hate not to have any impactful or complex problems to work on, which usually translates to lots of work on many different fronts. How can we progress in multiple areas while keeping a good pace on delivering new features, UX/DX improvements, maintenance, fixing bugs, and more?

I'm not advocating having a team that focuses on all of this stuff at the same time, but to be critical and think about what can be parallelized, taking into account the team's capacity so that we can have continuous health progress on areas that will have a positive impact but would never be prioritized. 

Your company won't go bank corrupt if the team takes three weeks more to deliver that big feature and yet fixes some bugs and improves DX along the way. But you can only start with people who believe you give them space to succeed and support a solid/healthy process.


<h3>Applying the continuity formula</h3>

<math display="inline">
  <mfrac>
    <msup>
      <mi>Work that needs to get done</mi>
    </msup>
    <mn>Available/wanted Time</mn>
  </mfrac>
</math>


Let's suppose we have a migration work to get done, we would:

 - breakdown and have a clear understanding of the work needed. 
 - Apply and break down chunks of this work on top of available or wanted time.

This list of actions gives us a very boring constant line:

<figure class="fig" data-fig="continuity-applied-to-software-development-processes/graph-1.png"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="A constant line: the same amount of work at every step." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig1-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig1-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig1-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig1-grid)"/><line x1="70" y1="40" x2="70" y2="340" stroke="#000" stroke-width="2.5"/><line x1="70" y1="340" x2="570" y2="340" stroke="#000" stroke-width="2.5"/><text x="82" y="50" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">work per step</text><text x="570" y="364" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="end" font-weight="400">time</text><rect x="78" y="250" width="52" height="90" fill="#FFC400"/><rect x="138" y="250" width="52" height="90" fill="#FFC400"/><rect x="198" y="250" width="52" height="90" fill="#FFC400"/><rect x="258" y="250" width="52" height="90" fill="#FFC400"/><rect x="318" y="250" width="52" height="90" fill="#FFC400"/><rect x="378" y="250" width="52" height="90" fill="#FFC400"/><rect x="438" y="250" width="52" height="90" fill="#FFC400"/><rect x="498" y="250" width="52" height="90" fill="#FFC400"/><line x1="70" y1="250" x2="560" y2="250" stroke="#000" stroke-width="2.5"/></svg><figcaption><b>Fig. 1</b> Each chunk of work fits the time available, so progress is a constant line: the same bite every step.</figcaption></figure>

No one sees the side effect of that constant visual representation; we eat the elephant one bit at a time. The side effect is that you will start with lots of work to get done but also linearly decrease this number and get closer to the finish. Isn't this how everything works in software?

<figure class="fig" data-fig="continuity-applied-to-software-development-processes/graph-2.png"><svg class="fig-plate" viewBox="0 0 600 380" role="img" aria-label="Work left going down one step at a time." xmlns="http://www.w3.org/2000/svg" font-family="Geist Mono Variable, ui-monospace, monospace"><defs><pattern id="fig2-grid" width="50" height="380" patternUnits="userSpaceOnUse"><line x1="0.5" y1="0" x2="0.5" y2="380" stroke="rgba(0,0,0,.08)"/></pattern><pattern id="fig2-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#000" stroke-width="1.5"/></pattern><marker id="fig2-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#000"/></marker></defs><rect width="600" height="380" fill="url(#fig2-grid)"/><line x1="70" y1="40" x2="70" y2="340" stroke="#000" stroke-width="2.5"/><line x1="70" y1="340" x2="570" y2="340" stroke="#000" stroke-width="2.5"/><text x="82" y="50" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="start" font-weight="400">work left</text><text x="570" y="364" font-size="12" fill="rgba(0,0,0,.55)" text-anchor="end" font-weight="400">time</text><rect x="70" y="70" width="60" height="270" fill="rgba(0,0,0,.04)"/><rect x="70" y="70" width="60" height="33.75" fill="#FFC400"/><rect x="130" y="103.75" width="60" height="236.25" fill="none"/><rect x="130" y="103.75" width="60" height="33.75" fill="#FFC400"/><rect x="190" y="137.5" width="60" height="202.5" fill="rgba(0,0,0,.04)"/><rect x="190" y="137.5" width="60" height="33.75" fill="#FFC400"/><rect x="250" y="171.25" width="60" height="168.75" fill="none"/><rect x="250" y="171.25" width="60" height="33.75" fill="#FFC400"/><rect x="310" y="205" width="60" height="135" fill="rgba(0,0,0,.04)"/><rect x="310" y="205" width="60" height="33.75" fill="#FFC400"/><rect x="370" y="238.75" width="60" height="101.25" fill="none"/><rect x="370" y="238.75" width="60" height="33.75" fill="#FFC400"/><rect x="430" y="272.5" width="60" height="67.5" fill="rgba(0,0,0,.04)"/><rect x="430" y="272.5" width="60" height="33.75" fill="#FFC400"/><rect x="490" y="306.25" width="60" height="33.75" fill="none"/><rect x="490" y="306.25" width="60" height="33.75" fill="#FFC400"/><path d="M70,70 H130 V103.75 H190 V137.5 H250 V171.25 H310 V205 H370 V238.75 H430 V272.5 H490 V306.25 H550 V340" fill="none" stroke="#000" stroke-width="2.5"/></svg><figcaption><b>Fig. 2</b> The side effect: the work left goes down at a steady rate until it is done.</figcaption></figure>


<h2>The unmeasurable side effects</h2>

As with everything with humans involved, there will be some side effects that I like to call the unmeasurable ones; they are unmeasurable because we are talking about human feelings, motivations, and beliefs. 

Think about this: if your team has been mentioning and asking to work on a long migration that has become a significant problem for the team's velocity and quality for years, this will directly affect the team's happiness and motivation. Not addressing big concerns/projects like that can drastically decrease the team's trust in the company's capacity to support a solid and healthy process. 

Side effects also extend beyond productivity metrics. It can increase innovation and creative problem-solving by applying continuity and giving back time to teams since they are not spending all the time and energy trying to figure out how to eat the elephant.

Ultimately, we all have one goal: to ship with quality and faster.




