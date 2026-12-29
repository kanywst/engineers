---
name: Vint Cerf
nameJa: ヴィント・サーフ
born: 1943
field: Networks and the web
decision: Make the computers at each end responsible for reliable delivery
gaveUp: A network that promises delivery
moment: "1974. You are joining networks that all work differently, and some packets will be lost on the way."
refused: "Make the network promise delivery"
why: "“No transmission can be 100 percent reliable”, so the sender waits for an acknowledgement and sends again if none arrives."
objectCaption: "The front panel of the first Interface Message Processor, the ARPANET’s packet switch, at UCLA."
object:
  src: ../../assets/objects/cerf.jpg
  author: "FastLizard4"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0/
  page: "https://commons.wikimedia.org/wiki/File:Interface_Message_Processor_Front_Panel.jpg"
ground: "#c9d655"
figure: "The two ends confirm and resend across a simple network. In red, a packet the network lost."
tags: [failure, simplicity, scale]
photo:
  src: ../../assets/people/cerf.jpg
  author: "Duncan.Hull"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0
  page: "https://commons.wikimedia.org/wiki/File:Dr_Vint_Cerf_ForMemRS_(cropped).jpg"
sources:
  - title: Cerf and Kahn, A Protocol for Packet Network Intercommunication (1974)
    url: https://www.cs.princeton.edu/courses/archive/fall06/cos561/papers/cerf74.pdf
    kind: primary
  - title: David Clark, The Design Philosophy of the DARPA Internet Protocols (1988)
    url: https://groups.csail.mit.edu/ana/Publications/PubPDFs/The%20design%20philosophy%20of%20the%20DARPA%20internet%20protocols.pdf
    kind: secondary
  - title: Vita contributed by Vinton Cerf, GangaLib (2018)
    url: https://www.gangalib.org/cerfvita.php
    kind: own-words
  - title: Vint Cerf, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Vint_Cerf
    kind: secondary
timeline:
  - { year: 1972, text: "Receives a PhD from UCLA and joins Stanford" }
  - { year: 1974, text: "Publishes the internetworking paper with Robert Kahn" }
  - { year: 1982, text: "Moves to MCI and leads the engineering of MCI Mail" }
  - { year: 1992, text: "Becomes founding president of the Internet Society" }
  - { year: 2005, text: "Joins Google" }
  - { year: 2026, text: "Leaves Google" }
awards:
  - { year: 1997, name: "National Medal of Technology (with Robert Kahn)" }
  - { year: 2004, name: "Turing Award (with Robert Kahn)" }
  - { year: 2005, name: "Presidential Medal of Freedom (with Robert Kahn)" }
  - { year: 2013, name: "Queen Elizabeth Prize for Engineering (with Louis Pouzin, Robert Kahn, Tim Berners-Lee and Marc Andreessen)" }
  - { year: 2023, name: "IEEE Medal of Honor" }
---

## What they decided

Cerf and Robert Kahn wanted to join networks that worked differently. Their 1974 paper keeps the gateways between networks "as simple and reliable as possible". The sending computer waits for an acknowledgement and sends again if none arrives, because "no transmission can be 100 percent reliable".

## What they gave up

Each computer has to do more work: numbering data, spotting duplicates, resending. The 1974 paper also expected gateways to account for traffic, but David Clark's 1988 history ranks accounting last among the goals and says the Internet still had few tools for it. Gateways did gain something: they hold no essential state about connections, so one can fail without ending a conversation.

## Where it helps today

A queue or proxy that says "delivered" cannot know that the work was done. Put the retry and the duplicate check in the service that cares about the result, and keep the middle simple enough to restart at any time.
