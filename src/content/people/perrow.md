---
name: Charles Perrow
nameJa: チャールズ・ペロー
born: 1925
died: 2019
field: Safety and human error
decision: Treat some accidents as a normal result of how the system is built
gaveUp: Some technologies altogether, if they cannot be redesigned
moment: "1979. A reactor at Three Mile Island has failed in a way nobody foresaw."
refused: "Keep the technology, and add more safety devices"
why: "When parts affect each other in unexpected ways and there is no slack, Perrow argued, one more safeguard is not always the answer."
objectCaption: "The Three Mile Island power station in 1979."
object:
  src: ../../assets/objects/perrow.jpg
  author: "United States Department of Energy"
  license: "Public domain"
  page: "https://commons.wikimedia.org/wiki/File:Three_Mile_Island_(color).jpg"
ground: "#dfa995"
figure: "Left to right, interactions grow more complex; bottom to top, coupling gets tighter. In red, systems that are both."
tags: [failure, reliability, scale]
sources:
  - title: "Perrow, Fukushima, risk, and probability: Expect the unexpected, Bulletin of the Atomic Scientists (2011)"
    url: https://thebulletin.org/2011/04/fukushima-risk-and-probability-expect-the-unexpected/
    kind: own-words
  - title: Shrivastava, Sonpar and Pazzaglia, Normal Accident Theory versus High Reliability Theory, Human Relations (2009)
    url: https://maritimesafetyinnovationlab.org/wp-content/uploads/2026/05/Normal-Accident-Theory-Versus-High-Reliability-Theory-A-Resolution-and-Call-for-an-Open-Systems-View-of-Accidents.pdf
    kind: secondary
  - title: Review of Normal Accidents with page numbers, Safetymatters (2013)
    url: https://www.safetymattersblog.com/2013/08/normal-accidents-by-charles-perrow.html
    kind: secondary
  - title: Normal Accidents, Wikipedia
    url: https://en.wikipedia.org/wiki/Normal_Accidents
    kind: secondary
  - title: Charles Bryce Perrow, New Haven Independent (2019)
    url: https://www.newhavenindependent.org/2019/11/25/charles_bryce_perrow_94/
    kind: secondary
  - title: Award recipients, ASA Section on Organizations, Occupations, and Work (archived)
    url: https://web.archive.org/web/20220907063724/https://www.asanet.org/communities-sections/sections/current-sections/organizations-occupations-and-work/organizations-occupations-and-work-award-recipient-history
    kind: secondary
  - title: Charles Perrow, Wikipedia (timeline)
    url: https://en.wikipedia.org/wiki/Charles_Perrow
    kind: secondary
timeline:
  - { year: 1960, text: "Receives a PhD in sociology from the University of California, Berkeley" }
  - { year: 1981, text: "Publishes on the Three Mile Island accident and joins Yale" }
  - { year: 1984, text: "Publishes Normal Accidents" }
  - { year: 2000, text: "Becomes professor emeritus" }
awards:
  - { year: 2003, name: "Max Weber Book Award, American Sociological Association section on organizations and work (for Organizing America)" }
  - { year: 2019, name: "Distinguished Career Award, same section" }
todo:
  - Check this page against the book Normal Accidents (1984). The quotes from the book come from a review that gives page numbers.
  - A photo with a free license.
---

## What they decided

After the Three Mile Island accident, Perrow named two properties to look for. Complex interactions mean that parts affect each other in ways nobody expects. Tight coupling means that there is little slack to stop one failure from causing the next. A system with both will, on rare occasions, have accidents that no one could foresee. In 2011 Perrow described these as "rare but inevitable": even if everyone plays safe and tries hard, "small failures can interact in totally unexpected ways to defeat all safety devices".

## What they gave up

Perrow argued that redundancy can add complexity and new ways to fail, so more safeguards are not always the answer. Some systems should be radically redesigned or, failing that, given up. The book counts nuclear power among those that "should be abandoned because the inevitable risks outweigh any reasonable benefits". It also admits a weakness: where each system sits on the chart is "based entirely on subjective judgments on my part". Researchers of high-reliability organizations disagree: they study aircraft carriers and air traffic control, and argue that good organization can prevent such accidents. Critics also say neither theory can be tested, since each can explain away any outcome.

## Where it helps today

Before adding a second failover or another layer of retries, ask whether it adds a new interaction. Often the better change is slack: a queue, a timeout, a manual stop, or a part that can fail alone.
