---
name: Richard Hamming
nameJa: リチャード・ハミング
born: 1915
died: 1998
field: Theory
decision: Spend extra bits so the machine can fix its own errors
gaveUp: Some of the capacity to carry data
moment: "The computer can tell that it has made an error. On weekends nobody is there to fix it, so it drops your job."
refused: "Use every bit to carry data"
why: "With check bits in the right places, the checks spell out where the wrong bit is. The machine flips it and carries on."
objectCaption: "The Bell relay computer at Aberdeen, Maryland. Hamming’s paper counts two or three relay failures a day in the two machines there."
object:
  src: ../../assets/objects/hamming.jpg
  author: "U.S. Army"
  license: "Public domain"
  page: "https://commons.wikimedia.org/wiki/File:Bell_Relay_Computer.png"
ground: "#bcc1bd"
figure: "The data 1011 sent as seven bits. In red, the three check bits; each row shows the positions that one of them checks."
tags: [reliability, failure, automation]
sources:
  - title: Error Detecting and Error Correcting Codes (1950)
    url: https://zoo.cs.yale.edu/classes/cs323/doc/Hamming.pdf
    kind: primary
  - title: Error Control Coding, lecture slides, CERN (quotes the 1977 interview printed in T. Thompson's book, p. 17)
    url: https://indico.cern.ch/event/48127/attachments/956600/1357608/Error_Control_Coding.pdf
    kind: secondary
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
  - Check the 1977 interview against Thompson's book. The quote comes from lecture slides that cite page 17.
---

## What they decided

The relay computers at Bell Labs could detect an error but not fix it. On nights and weekends nobody was there to step in, so a calculation often stopped, though the machine might move on to another problem. In a 1977 interview Hamming recalled being annoyed after finding the work dumped two weekends in a row: "I wanted those answers and two weekends had been lost." Hamming added check bits placed so that, when one bit is wrong, the checks spell out its position. The machine flips that bit and carries on.

## What they gave up

Check bits take up room that could carry data. The paper says this can be seen as lowering the capacity of the channel. The guarantee is also narrow: the basic code fixes one wrong bit per block, and one more check bit lets it detect, but not fix, two. Hamming added that little was known about when the extra cost pays off.

## Where it helps today

For each failure your system detects, decide whether to stop, retry or repair. Repair pays off when nobody is watching or a retry is expensive, but state how many errors it can fix, because beyond that it may repair the wrong thing.
