---
name: Butler Lampson
nameJa: バトラー・ランプソン
born: 1943
field: Operating systems
decision: Give an interface one job, and leave the rest to its users
gaveUp: The general solution that covers every case
moment: "1983. The interface you are designing could cover every case that anyone may ever need."
refused: "Build the general version that covers them all"
why: "“Don’t generalize; generalizations are generally wrong.” People who do not need the power still pay for it."
objectCaption: "A Xerox Alto from 1973. Lampson had written the memo Why Alto? the year before."
object:
  src: ../../assets/objects/lampson.jpg
  author: "The wub"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0/
  page: "https://commons.wikimedia.org/wiki/File:Xerox_Alto_I,_1973,_Computer_History_Museum.jpg"
ground: "#e0ae72"
figure: "A small part with one way in and one way out. In red, the general one that would cover every case."
tags: [simplicity, abstraction, performance]
photo:
  src: ../../assets/people/lampson.jpg
  author: "Duncan.Hull"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0
  page: "https://commons.wikimedia.org/wiki/File:Butler_Lampson_Royal_Society_(cropped).jpg"
sources:
  - title: Hints for Computer System Design (1983)
    url: https://bwlampson.site/33-Hints/Acrobat.pdf
    kind: primary
  - title: Curriculum vitae
    url: https://bwlampson.site/WebCV.html
    kind: own-words
  - title: Butler Lampson, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Butler_Lampson
    kind: secondary
timeline:
  - { year: 1971, text: "Becomes a founding member of Xerox PARC" }
  - { year: 1972, text: "Writes the memo Why Alto?" }
  - { year: 1983, text: "Publishes Hints for Computer System Design" }
  - { year: 1984, text: "Moves to Digital Equipment Corporation" }
  - { year: 1995, text: "Moves to Microsoft Research" }
awards:
  - { year: 1984, name: "ACM Software System Award (with Robert Taylor and Charles Thacker)" }
  - { year: 1992, name: "Turing Award" }
  - { year: 2001, name: "IEEE John von Neumann Medal" }
  - { year: 2004, name: "Draper Prize (with Alan Kay, Robert Taylor and Charles Thacker)" }
---

## What they decided

"Do one thing at a time, and do it well." In his 1983 paper Lampson argues that an interface should capture the minimum essentials, run fast, and leave the remaining problems to the program that calls it. "Don't generalize; generalizations are generally wrong."

## What they gave up

The caller has to build whatever the interface leaves out. The trouble with a slow, powerful operation, he writes, is that people who do not need the power still pay for it. The paper opens with a disclaimer: these hints are not laws, not always consistent, and not guaranteed to work.

## Where it helps today

When a function gains its fifth option, check who pays for it. If most callers do not need the option, offer the fast basic operation and let the one caller who does need it combine calls.
