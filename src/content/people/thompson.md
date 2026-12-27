---
name: Ken Thompson
nameJa: ケン・トンプソン
born: 1943
field: Operating systems
decision: Let the kernel make as few decisions as possible
gaveUp: Peak efficiency and precise error reports
tags: [simplicity, abstraction]
photo:
  src: ../../assets/people/thompson.jpg
  author: "A.C.Diller"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0
  page: "https://commons.wikimedia.org/wiki/File:Ken_Thompson,_2019.jpg"
sources:
  - title: UNIX Implementation, Bell System Technical Journal (1978)
    url: https://users.soe.ucsc.edu/~sbrandt/221/Papers/History/thompson-bstj78.pdf
    kind: primary
  - title: Ritchie and Thompson, The UNIX Time-Sharing System
    url: https://dsf.berkeley.edu/cs262/unix.pdf
    kind: primary
  - title: Ken Thompson, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Ken_Thompson
    kind: secondary
timeline:
  - { year: 1966, text: "Receives a master's degree from Berkeley and joins Bell Labs" }
  - { year: 1969, text: "Works on the first version of Unix (1969–70) with Dennis Ritchie" }
  - { year: 1978, text: "Publishes UNIX Implementation" }
  - { year: 1992, text: "Develops the UTF-8 encoding with Rob Pike" }
  - { year: 2006, text: "Joins Google, and later co-develops Go" }
awards:
  - { year: 1983, name: "Turing Award (with Dennis Ritchie)" }
  - { year: 1990, name: "IEEE Richard W. Hamming Medal (with Dennis Ritchie)" }
  - { year: 1998, name: "National Medal of Technology (with Dennis Ritchie)" }
  - { year: 2011, name: "Japan Prize (with Dennis Ritchie)" }
---

## What they decided

The kernel is the one part of Unix that users cannot replace, so Thompson wrote that it "should make as few real decisions as possible". That did not mean many options. It meant one way to do each thing, simple enough for others to build on. To the system, a file is just an array of bytes.

## What they gave up

Efficiency: "Throughout, simplicity has been substituted for efficiency." The paper is open about other costs. Writes to disk are delayed, which makes handling I/O errors properly "almost impossible", and a sudden stop almost certainly leaves some writes unfinished.

## Where it helps today

In a shared platform, keep the part no team can replace small and free of policy, and leave formats, retries and naming to the layer above. Document what the simple version loses in a crash.
