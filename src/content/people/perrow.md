---
name: Charles Perrow
nameJa: チャールズ・ペロー
born: 1925
died: 2019
field: Safety and human error
decision: Treat some accidents as a normal result of how the system is built
gaveUp: Some technologies altogether, if they cannot be redesigned
tags: [failure, reliability, scale]
sources:
  - title: Shrivastava, Sonpar and Pazzaglia, Normal Accident Theory versus High Reliability Theory, Human Relations (2009)
    url: https://maritimesafetyinnovationlab.org/wp-content/uploads/2026/05/Normal-Accident-Theory-Versus-High-Reliability-Theory-A-Resolution-and-Call-for-an-Open-Systems-View-of-Accidents.pdf
    kind: secondary
  - title: Normal Accidents, Wikipedia
    url: https://en.wikipedia.org/wiki/Normal_Accidents
    kind: secondary
  - title: Charles Perrow, Wikipedia (timeline)
    url: https://en.wikipedia.org/wiki/Charles_Perrow
    kind: secondary
timeline:
  - { year: 1960, text: "Receives a PhD in sociology from the University of California, Berkeley" }
  - { year: 1981, text: "Publishes on the Three Mile Island accident and joins Yale" }
  - { year: 1984, text: "Publishes Normal Accidents" }
  - { year: 2000, text: "Becomes professor emeritus" }
todo:
  - Check this page against the book Normal Accidents (1984). It rests on secondary sources only.
  - Awards. None confirmed yet.
  - A photo with a free license.
---

## What they decided

After the Three Mile Island accident, Perrow named two properties to look for. Complex interactions mean that parts affect each other in ways nobody expects. Tight coupling means that there is little slack to stop one failure from causing the next. A system with both will, on rare occasions, have accidents that no one could foresee.

## What they gave up

Perrow argued that redundancy can add complexity and new ways to fail, so more safeguards are not always the answer. Some systems, he suggested, should be radically redesigned or, failing that, abandoned. Researchers of high-reliability organizations disagree: they study aircraft carriers and air traffic control, and argue that good organization can prevent such accidents. Critics also say neither theory can be tested, since each can explain away any outcome.

## Where it helps today

Before adding a second failover or another layer of retries, ask whether it adds a new interaction. Often the better change is slack: a queue, a timeout, a manual stop, or a part that can fail alone.
