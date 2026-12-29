---
name: Radia Perlman
nameJa: ラディア・パールマン
born: 1951
field: Networks and the web
decision: Have bridges switch off loops by themselves, with nothing to configure
gaveUp: The shortest path, and the use of spare links
moment: "Two networks are joined in a loop, and packets can go round forever. No one may be asked to configure anything."
refused: "Use every link, and always the shortest path"
why: "The bridges agree among themselves on a set of links with no loop in it. Perlman expected this to last a few months; in 2019 it was still widely deployed."
objectCaption: "A tap for thick yellow Ethernet cable. Its pins pierce the cable to reach the wire."
object:
  src: ../../assets/objects/perlman.jpg
  author: "Alistair1978"
  license: "CC BY-SA 2.5"
  licenseUrl: https://creativecommons.org/licenses/by-sa/2.5/
  page: "https://commons.wikimedia.org/wiki/File:VampireTap.jpg"
ground: "#86b6ee"
figure: "The bridges keep a tree of links with no loop in it. In red, the spare links they switch off."
tags: [automation, failure, compatibility]
photo:
  src: ../../assets/people/perlman.jpg
  author: "Scientist-100 at English Wikipedia"
  license: "Public domain"
  page: "https://commons.wikimedia.org/wiki/File:Radia_Perlman_2009.jpg"
sources:
  - title: Network Protocol Folklore, ACM SIGCOMM CCR (2019)
    url: https://ccronline.sigcomm.org/wp-content/uploads/2019/10/acmdl19-336.pdf
    kind: own-words
  - title: "RFC 5556, TRILL: Problem and Applicability Statement (2009)"
    url: https://www.rfc-editor.org/rfc/rfc5556.txt
    kind: primary
  - title: Interview about the book Interconnections
    url: http://www.dista.de/netstpint.htm
    kind: own-words
  - title: Radia Perlman, Lemelson-MIT
    url: https://lemelson.mit.edu/resources/radia-perlman
    kind: secondary
  - title: Radia Perlman, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Radia_Perlman
    kind: secondary
timeline:
  - { year: 1980, text: "Joins Digital Equipment Corporation" }
  - { year: 1985, text: "Publishes the spanning tree algorithm" }
  - { year: 1988, text: "Receives a PhD in computer science from MIT" }
  - { year: 1997, text: "Joins Sun Microsystems" }
awards:
  - { year: 2006, name: "USENIX Lifetime Achievement Award" }
  - { year: 2010, name: "SIGCOMM Award" }
  - { year: 2014, name: "Internet Hall of Fame" }
  - { year: 2016, name: "National Inventors Hall of Fame" }
---

## What they decided

Joining Ethernets with bridges fails if the wiring contains a loop, because packets can circulate forever. Perlman's algorithm lets the bridges agree on a loop-free subset of links. The constraints were strict: no changes to the attached computers, no room in the packet, and no configuration.

## What they gave up

Traffic does not always take the best route: it follows the tree even when a more direct link exists, and spare links sit unused until something fails. Perlman never thought it was the right answer: "I still thought it was a kludge", because the real fix was to add a network layer to the computers. She expected it to last a few months. In 2009 she and Joe Touch wrote RFC 5556, which lists these limits and suggests using routing protocols between bridges, while staying compatible with existing ones.

## Where it helps today

A workaround that needs no change from anyone else can outlive the proper fix: Perlman expected months, and in 2019 she wrote that spanning tree was still widely deployed. Before you ship one, find out which limit people will hit first.
