---
name: Dennis Ritchie
nameJa: デニス・リッチー
born: 1941
died: 2011
field: Programming languages
decision: Add types to B while keeping most existing B code working
gaveUp: Strict type checking
moment: "1971. You are adding types to a language called B, and people already have programs written in it."
refused: "Check types strictly, and have the old programs rewritten"
why: "One rule carried the old programs across: an array’s name, used in an expression, turns into a pointer to its first element."
objectCaption: "A PDP-11/40. C and Unix became popular on the PDP-11 family."
object:
  src: ../../assets/objects/ritchie.jpg
  author: "Stefan Kögl"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0/
  page: "https://commons.wikimedia.org/wiki/File:Pdp-11-40.jpg"
  focus: "50% 85%"
ground: "#ee8fae"
figure: "The name of an array becomes a pointer to its first element. In red, a pointer past the end, which the language allows you to write."
tags: [compatibility, language design]
photo:
  src: ../../assets/people/ritchie.jpg
  author: "Denise Panyik-Dale"
  license: "CC BY 2.0"
  licenseUrl: https://creativecommons.org/licenses/by/2.0
  page: "https://commons.wikimedia.org/wiki/File:Dennis_Ritchie_2011.jpg"
sources:
  - title: The Development of the C Language (1993)
    url: https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html
    kind: own-words
  - title: Biography, Bell Labs
    url: https://www.nokia.com/bell-labs/about/dennis-m-ritchie/bigbio1st.html
    kind: own-words
  - title: Dennis Ritchie, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Dennis_Ritchie
    kind: secondary
timeline:
  - { year: 1967, text: "Starts working at Bell Labs" }
  - { year: 1971, text: "Begins extending the B language" }
  - { year: 1972, text: "The most creative period of C's development, by Ritchie's own account" }
  - { year: 1978, text: "Publishes The C Programming Language with Brian Kernighan" }
  - { year: 2007, text: "Retires" }
awards:
  - { year: 1983, name: "Turing Award (with Ken Thompson)" }
  - { year: 1990, name: "IEEE Richard W. Hamming Medal (with Ken Thompson)" }
  - { year: 1998, name: "National Medal of Technology (with Ken Thompson)" }
  - { year: 2011, name: "Japan Prize (with Ken Thompson)" }
---

## What they decided

C grew out of B, Ken Thompson's language with a single data type. When Ritchie added types and structures, one rule carried the old programs across: an array's name, used in an expression, turns into a pointer to its first element. Most existing B code kept working.

## What they gave up

Ritchie writes that type safety "did not seem as important then", and that compilers stayed tolerant of type errors because existing programs had to be adapted as the language changed. The link between arrays and pointers became one of C's most criticized features. Steve Johnson wrote a separate tool, lint, to report what the compiler let through.

## Where it helps today

When you add rules to something already in use, such as types in an untyped codebase, letting old code pass gets you adopted, and the leniency tends to stay. Ship the strict check as a separate tool on day one, and pick a date for making it the default.
