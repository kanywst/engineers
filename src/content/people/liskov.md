---
name: Barbara Liskov
nameJa: バーバラ・リスコフ
born: 1939
field: Programming languages
decision: Let only a type's own operations touch its data
gaveUp: Inheritance
moment: "You are designing a language called CLU. An earlier one, Simula, has shown you inheritance."
refused: "Add inheritance"
why: "Callers depend only on what a type does, so the way it stores things can change without breaking them."
ground: "#a9d3d2"
figure: "Data inside a ring of operations, the only way in. In red, the family of subtypes that CLU left out."
tags: [abstraction, language design]
photo:
  src: ../../assets/people/liskov.jpg
  author: "Kenneth C. Zirkel"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0
  page: "https://commons.wikimedia.org/wiki/File:Barbara_Liskov_MIT_computer_scientist_2010.jpg"
sources:
  - title: A History of CLU (1992)
    url: https://publications.csail.mit.edu/lcs/pubs/pdf/MIT-LCS-TR-561.pdf
    kind: own-words
  - title: Barbara Liskov, ACM Turing Award biography
    url: https://amturing.acm.org/award_winners/liskov_1108679.cfm
    kind: secondary
  - title: Barbara Liskov, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Barbara_Liskov
    kind: secondary
timeline:
  - { year: 1968, text: "Receives a PhD in computer science from Stanford" }
  - { year: 1974, text: "Publishes Programming with Abstract Data Types with Stephen Zilles" }
  - { year: 1977, text: "Publishes Abstraction Mechanisms in CLU with Alan Snyder, Russell Atkinson and Craig Schaffert" }
  - { year: 1994, text: "Publishes A Behavioral Notion of Subtyping with Jeannette Wing" }
awards:
  - { year: 2004, name: "IEEE John von Neumann Medal" }
  - { year: 2008, name: "Turing Award" }
  - { year: 2018, name: "IEEE Computer Society Computer Pioneer Award" }
---

## What they decided

In CLU, which Liskov designed with her students Russ Atkinson, Craig Schaffert and Alan Snyder, a type is a cluster of operations, and code outside the cluster cannot reach the data inside. Callers depend on what the type does, so the way it stores things can change without breaking them.

## What they gave up

CLU has no inheritance. The group had seen it in Simula and felt it was "a distraction from what we were trying to do". Looking back, Liskov still considered reusing code through inheritance undesirable in programs built by many people, because subclasses come to depend on the superclass's internals. But she also wrote that subtype polymorphism is useful, and that she would probably try to include it in a new design.

## Where it helps today

Before showing another team a field, a table or an internal JSON shape, ask whether you want to keep it forever, and if not, expose an operation instead. When you extend a class only to reuse its code, try holding it as a member first.
