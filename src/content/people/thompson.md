---
name: Ken Thompson
nameJa: ケン・トンプソン
born: 1943
field: Operating systems
decision: Let the kernel make as few decisions as possible
gaveUp: Peak efficiency and precise error reports
moment: "You are writing the kernel, the one part of Unix that its users cannot replace."
refused: "Build in the best efficiency and exact error reports"
why: "He wanted one way to do each thing, general enough to cover the other options."
objectCaption: "A DEC PDP-7. Thompson started Unix on one in 1969."
object:
  src: ../../assets/objects/thompson.webp
  author: "Toresbe, edited by Pittigrilli"
  license: "CC SA 1.0"
  licenseUrl: https://creativecommons.org/licenses/sa/1.0/
  page: "https://commons.wikimedia.org/wiki/File:DEC_PDP-7_Minicomputer_from_1964_standing_in_Oslo_prior_to_restoration_in_2005_(edited_image,_without_background)_No_1.jpg"
  cutout: true
  fit: contain
ground: "#8fbccb"
figure: "A small kernel hands a file to the disk as a row of bytes. In red, delayed writes that are lost if the system stops."
tags: [simplicity, abstraction]
photo:
  src: ../../assets/people/thompson.jpg
  author: "A.C.Diller"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0
  page: "https://commons.wikimedia.org/wiki/File:Ken_Thompson%2C_2019.jpg"
sources:
  - title: UNIX Implementation, Bell System Technical Journal (1978)
    url: https://users.soe.ucsc.edu/~sbrandt/221/Papers/History/thompson-bstj78.pdf
    kind: primary
  - title: Ritchie and Thompson, The UNIX Time-Sharing System
    url: https://dsf.berkeley.edu/cs262/unix.pdf
    kind: primary
  - title: Kenneth Lane Thompson, ACM Turing Award biography
    url: https://amturing.acm.org/award_winners/thompson_4588371.cfm
    kind: secondary
  - title: Ken Thompson, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Ken_Thompson
    kind: secondary
timeline:
  - { year: 1966, text: "Receives a master's degree from Berkeley and joins Bell Labs" }
  - { year: 1969, text: "Starts Unix on a little-used PDP-7; Dennis Ritchie and others soon join" }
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

The kernel is the one part of Unix that users cannot replace, so Thompson wrote that it "should make as few real decisions as possible". He wanted one way to do each thing, general enough to cover the other options. To the system, a file is just an array of bytes.

## What they gave up

The paper says it directly: "Throughout, simplicity has been substituted for efficiency." Disk I/O runs asynchronously, which makes reporting errors to the user "almost impossible". Writes are also delayed, so a sudden stop almost certainly leaves some of them unfinished.

## Where it helps today

In a shared platform, keep the part no team can replace small and free of policy, and leave formats, retries and naming to the layer above. Document what the simple version loses in a crash.
