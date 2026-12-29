---
name: Leslie Lamport
nameJa: レスリー・ランポート
born: 1941
field: Distributed systems
decision: Order events by which could have affected which
gaveUp: One true time for the whole system
moment: "1978. Three computers have three clocks, and you need one order for everything that happened."
refused: "Rely on one true time for the whole system"
why: "Counters carried on the messages are enough for every machine to agree on one sequence, without a shared clock."
objectCaption: "Clocks at Kraków airport, 2010. The minute hands do not agree."
object:
  src: ../../assets/objects/lamport.jpg
  author: "Piotrus"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0/
  page: "https://commons.wikimedia.org/wiki/File:John_Paul_II_Airport_in_Balice-Krak%C3%B3w_-_broken_clocks.JPG"
  fit: contain
ground: "#e2bf93"
figure: "Three machines and the messages between them, time running down. In red, the shared clock they do not have."
tags: [scale, definitions]
photo:
  src: ../../assets/people/lamport.jpg
  author: "Leslie Lamport"
  license: "Copyrighted free use"
  page: "https://commons.wikimedia.org/wiki/File:Leslie_Lamport.jpg"
sources:
  - title: Time, Clocks, and the Ordering of Events in a Distributed System (1978)
    url: https://lamport.azurewebsites.net/pubs/time-clocks.pdf
    kind: primary
  - title: Leslie Lamport, ACM Turing Award biography
    url: https://amturing.acm.org/award_winners/lamport_1205376.cfm
    kind: secondary
  - title: Leslie Lamport, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Leslie_Lamport
    kind: secondary
timeline:
  - { year: 1972, text: "Receives a PhD in mathematics from Brandeis University" }
  - { year: 1978, text: "Publishes Time, Clocks, and the Ordering of Events in a Distributed System" }
  - { year: 1986, text: "Publishes the first LaTeX manual" }
  - { year: 2001, text: "Joins Microsoft Research" }
  - { year: 2025, text: "Retires" }
awards:
  - { year: 2000, name: "PODC Influential Paper Award" }
  - { year: 2008, name: "IEEE John von Neumann Medal" }
  - { year: 2013, name: "Turing Award" }
---

## What they decided

One event comes before another if it could have affected it: both happened in the same process in that order, or a message links them. Counters carried on messages respect that order, and every machine can use them to agree on one sequence without a shared clock.

## What they gave up

For events with no such link, there is no real "first"; the paper picks an order that is partly arbitrary. If you make a request, then phone a friend who makes another, the system may put your friend's first, because it never saw the call. Lamport calls this "anomalous behavior"; avoiding it takes extra information or well-synchronized physical clocks. Failures are left out of scope.

## Where it helps today

Do not sort logs from several servers by timestamp and read the result as cause and effect. Pass a request ID with each message to find related events, and a version number or counter to order them.
