---
name: Tim Berners-Lee
nameJa: ティム・バーナーズ＝リー
born: 1955
field: Networks and the web
decision: Let anyone link to anything, with no central database of links
gaveUp: The guarantee that a link still works
moment: "1989. You want documents on every kind of system to link to each other. Some of those documents will vanish."
refused: "Keep a central database, so that no link ever breaks"
why: "Dropping the link database allowed “the system to scale, but allowing for dangling links”."
objectCaption: "The NeXT computer that was the first web server. The label asks people not to power it down."
object:
  src: ../../assets/objects/berners-lee.jpg
  author: "Coolcaesar"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0/
  page: "https://commons.wikimedia.org/wiki/File:First_Web_Server.jpg"
  focus: "100% 50%"
ground: "#63b9c0"
figure: "Pages link to each other in any direction. In red, a link to a page that is gone."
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
  - title: Longer biography, W3C (timeline)
    url: https://www.w3.org/People/Berners-Lee/Longer.html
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
  - { year: 1995, name: "ACM Software System Award (with Robert Cailliau)" }
  - { year: 2007, name: "Order of Merit" }
  - { year: 2013, name: "Queen Elizabeth Prize for Engineering (with Louis Pouzin, Robert Kahn, Vint Cerf and Marc Andreessen)" }
  - { year: 2016, name: "Turing Award" }
---

## What they decided

The 1989 proposal asks for a system where existing systems can be linked together "without requiring any central control or coordination". The web that followed has no central list where links must be registered.

## What they gave up

Any link may break. Looking back, Berners-Lee says the main difference from earlier hypertext was dropping the link database, "allowing the system to scale, but allowing for dangling links". People he pitched to reasonably asked what was new, and it took a long time for this to surface as the answer. The proposal also set aside copyright enforcement and data security as secondary at CERN.

## Where it helps today

When services refer to each other's records, decide whether a reference may go stale. If you accept that, you avoid a shared database, but every reader must handle "not found" as a normal answer.
