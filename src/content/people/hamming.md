---
name: Richard Hamming
nameJa: リチャード・ハミング
born: 1915
died: 1998
field: Theory
decision: Spend extra bits so the machine can fix its own errors
gaveUp: Some of the capacity to carry data
figure: "The data 1011 sent as seven bits. In red, the three check bits; each row shows the positions that one of them checks."
tags: [reliability, failure, automation]
sources:
  - title: Error Detecting and Error Correcting Codes (1950)
    url: https://zoo.cs.yale.edu/classes/cs323/doc/Hamming.pdf
    kind: primary
  - title: Richard W. Hamming, ACM Turing Award biography
    url: https://amturing.acm.org/award_winners/hamming_1000652.cfm
    kind: secondary
  - title: Richard Hamming, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Richard_Hamming
    kind: secondary
timeline:
  - { year: 1942, text: "Receives a PhD from the University of Illinois" }
  - { year: 1945, text: "Joins the Manhattan Project at Los Alamos" }
  - { year: 1946, text: "Joins Bell Telephone Laboratories" }
  - { year: 1950, text: "Publishes the paper on error-correcting codes" }
  - { year: 1976, text: "Moves to the Naval Postgraduate School" }
awards:
  - { year: 1968, name: "Turing Award" }
  - { year: 1979, name: "IEEE Emanuel R. Piore Award" }
  - { year: 1988, name: "IEEE Richard W. Hamming Medal" }
todo:
  - A photo with a free license.
  - The story that Hamming got angry when a weekend job stopped is told as an anecdote. The 1950 paper only says that unattended night and weekend runs often came to a halt.
---

## What they decided

The relay computers at Bell Labs could detect an error but not fix it. On nights and weekends nobody was there to step in, so a calculation often stopped, though the machine might move on to another problem. Hamming added check bits placed so that, when one bit is wrong, the checks spell out its position. The machine flips that bit and carries on.

## What they gave up

Check bits take up room that could carry data. The paper says this can be seen as lowering the capacity of the channel. The guarantee is also narrow: the basic code fixes one wrong bit per block, and one more check bit lets it detect, but not fix, two. Hamming added that little was known about when the extra cost pays off.

## Where it helps today

For each failure your system detects, decide whether to stop, retry or repair. Repair pays off when nobody is watching or a retry is expensive, but state how many errors it can fix, because beyond that it may repair the wrong thing.
