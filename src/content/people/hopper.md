---
name: Grace Hopper
nameJa: グレース・ホッパー
born: 1906
died: 1992
field: Programming languages
decision: Make the computer put its own programs together
gaveUp: The tightest possible machine code
moment: "1952. Programmers copy subroutines by hand, and keep getting the copying and the arithmetic wrong."
refused: "Keep fitting the code by hand, so that no jump is wasted"
why: "The big machine’s whole job was to copy things and do addition. “Why not make the computer do it?”"
objectCaption: "The console of a UNIVAC I, the machine in Hopper’s 1952 paper."
object:
  src: ../../assets/objects/hopper.jpg
  author: "The wub"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0/
  page: "https://commons.wikimedia.org/wiki/File:UNIVAC_I_console,_1951,_Computer_History_Museum.jpg"
ground: "#a9bccb"
figure: "Subroutines come out of a catalogue and are assembled into one program. In red, the extra jump that costs time."
tags: [automation, language design]
photo:
  src: ../../assets/people/hopper.jpg
  author: "James S. Davis"
  license: "Public domain"
  page: "https://commons.wikimedia.org/?curid=75915796"
sources:
  - title: The Education of a Computer (1952)
    url: https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/PL/p243-hopper.pdf
    kind: primary
  - title: Oral history, Computer History Museum (1980)
    url: https://archive.computerhistory.org/resources/text/Oral_History/Hopper_Grace/102702026.05.01.pdf
    kind: own-words
  - title: Biography of Grace Murray Hopper, Yale University
    url: https://president.yale.edu/biography-grace-murray-hopper
    kind: secondary
  - title: Grace Hopper, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Grace_Hopper
    kind: secondary
timeline:
  - { year: 1934, text: "Receives a PhD in mathematics from Yale" }
  - { year: 1944, text: "Joins the Harvard Mark I team" }
  - { year: 1949, text: "Joins the Eckert–Mauchly Computer Corporation" }
  - { year: 1952, text: "Finishes the A-0 compiler" }
  - { year: 1959, text: "Takes part in CODASYL, which creates COBOL" }
  - { year: 1986, text: "Retires from the Navy" }
awards:
  - { year: 1973, name: "Distinguished Fellow of the British Computer Society" }
  - { year: 1991, name: "National Medal of Technology" }
  - { year: 2016, name: "Presidential Medal of Freedom (posthumous)" }
---

## What they decided

Programmers of the time copied subroutines by hand, and got the copying and the address arithmetic wrong. In a 1980 interview Hopper describes "that beautiful big machine whose sole job was to copy things and do addition" and asks, "Why not make the computer do it?" The 1952 paper describes a "compiling routine" that builds a program from a catalogue of subroutines.

## What they gave up

Some machine efficiency. To compile in a single pass, A-0 handled forward jumps by routing them through a spare area, "at the cost of one extra jump". The 1952 paper names two more costs: a little time goes on duplicate data transfers that a tailor-made routine would avoid, and a subroutine missing from the library has to be written first.

## Where it helps today

If your runbook says "copy this block and adjust the numbers", that is a job for a script or a generator. Accept output that is a little worse than hand-made, and use the time you save to decide what the program should do.
