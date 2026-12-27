---
name: Tim Berners-Lee
nameJa: ティム・バーナーズ＝リー
born: 1955
field: Networks and the web
decision: Let anyone link to anything, with no central database of links
gaveUp: The guarantee that a link still works
tags: [scale, simplicity]
photo:
  src: ../../assets/people/berners-lee.jpg
  author: "Summit"
  license: "CC BY 4.0"
  licenseUrl: https://creativecommons.org/licenses/by/4.0
  page: "https://commons.wikimedia.org/wiki/File:Tim_Berners-Lee_at_the_2025_Web_Summit_(Cropped).jpg"
sources:
  - title: "Information Management: A Proposal (1989)"
    url: https://www.w3.org/History/1989/proposal.html
    kind: primary
  - title: Frequently asked questions, W3C
    url: https://www.w3.org/People/Berners-Lee/FAQ.html
    kind: own-words
  - title: Tim Berners-Lee, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Tim_Berners-Lee
    kind: secondary
timeline:
  - { year: 1980, text: "Builds ENQUIRE while working at CERN as a contractor" }
  - { year: 1989, text: "Writes the proposal that becomes the web" }
  - { year: 1990, text: "Publishes the first website" }
  - { year: 1994, text: "Founds the World Wide Web Consortium" }
  - { year: 2018, text: "Announces Inrupt" }
awards:
  - { year: 1995, name: "ACM Software System Award" }
  - { year: 2007, name: "Order of Merit" }
  - { year: 2013, name: "Queen Elizabeth Prize for Engineering" }
  - { year: 2016, name: "Turing Award" }
---

## What they decided

The 1989 proposal asks for a system where existing systems can be linked together "without requiring any central control or coordination". You can link to a page without asking its owner or registering the link anywhere.

## What they gave up

Links that never break. Looking back, Berners-Lee says the main difference from earlier hypertext was dropping the link database, "allowing the system to scale, but allowing for dangling links". People he pitched to reasonably asked what was new, and it took a long time for this to surface as the answer. The proposal also set aside copyright enforcement and data security as secondary at CERN.

## Where it helps today

When services refer to each other's records, decide whether a reference may go stale. If you accept that, you avoid a shared database, but every reader must handle "not found" as a normal answer.
