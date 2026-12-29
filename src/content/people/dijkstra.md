---
name: Edsger W. Dijkstra
nameJa: エドガー・ダイクストラ
born: 1930
died: 2002
field: Programming languages
decision: Remove go to from high-level languages
gaveUp: The freedom to jump anywhere
moment: "1968. With go to, a program can jump to any line. It gets hard to tell how it reached the one it is on."
refused: "Keep go to, and the freedom to jump anywhere"
why: "With only sequence, conditions, loops and calls, you can say where a run has got to by pointing at the text and a few counters."
objectCaption: "One line of Fortran on a punched card, early 1970s: IF(AA(J,J).NE.0.0) GOTO 43."
object:
  src: ../../assets/objects/dijkstra.webp
  author: "Harke"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0/
  page: "https://commons.wikimedia.org/wiki/File:Punch_card_Fortran_Uni_Stuttgart_(4).jpg"
  cutout: true
  focus: "0% 0%"
ground: "#f58d8f"
figure: "Code that reads from top to bottom. In red, the jumps that make it hard to say how a run got here."
tags: [language design, simplicity]
photo:
  src: ../../assets/people/dijkstra.jpg
  author: "Hamilton Richards"
  license: "CC BY-SA 3.0"
  licenseUrl: http://creativecommons.org/licenses/by-sa/3.0/
  page: "https://commons.wikimedia.org/wiki/File:Edsger_Wybe_Dijkstra.jpg"
sources:
  - title: "A Case against the GO TO Statement (EWD215), published as Go To Statement Considered Harmful (1968)"
    url: https://www.cs.utexas.edu/~EWD/transcriptions/EWD02xx/EWD215.html
    kind: primary
  - title: Donald Knuth, Structured Programming with go to Statements (1974)
    url: https://pic.plover.com/knuth-GOTO.pdf
    kind: secondary
  - title: Edsger W. Dijkstra, ACM Turing Award biography
    url: https://amturing.acm.org/award_winners/dijkstra_1053701.cfm
    kind: secondary
  - title: Edsger W. Dijkstra, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Edsger_W._Dijkstra
    kind: secondary
timeline:
  - { year: 1952, text: "Starts as a programmer at the Mathematical Centre in Amsterdam" }
  - { year: 1956, text: "Solves the shortest path problem" }
  - { year: 1959, text: "Receives a PhD from the University of Amsterdam" }
  - { year: 1962, text: "Becomes a professor in Eindhoven" }
  - { year: 1968, text: "Publishes the letter against go to" }
  - { year: 1984, text: "Moves to the University of Texas at Austin" }
awards:
  - { year: 1972, name: "Turing Award" }
  - { year: 1974, name: "Harry H. Goode Memorial Award" }
  - { year: 2002, name: "PODC Influential Paper Award" }
---

## What they decided

A programmer reads text, but what matters is the running process. With only sequence, conditions, loops and calls, you can say where a run has got to by pointing at the text and a few counters. Unrestricted go to takes that away, so Dijkstra argued it should be abolished from every language above machine code.

## What they gave up

Dijkstra did not claim that his list of constructs would cover every need, and warned that mechanically rewriting jumps would not make a program easier to follow. In 1974 Donald Knuth showed cases, such as leaving a loop early, where a jump can be clearer or faster, and found merit on both sides.

## Where it helps today

When reviewing code, pick a line and ask what must have happened before it. Callbacks, flags and shared state can make that as hard to answer as go to did.
