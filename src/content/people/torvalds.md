---
name: Linus Torvalds
nameJa: リーナス・トーバルズ
born: 1969
field: Operating systems
decision: Ship a monolithic kernel that works now
gaveUp: The cleaner microkernel design
tags: [simplicity, shipping]
photo:
  src: ../../assets/people/torvalds.jpg
  author: "Krd, crop by Von Sprat"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0
  page: "https://commons.wikimedia.org/wiki/File:LinuxCon_Europe_Linus_Torvalds_03_(cropped).jpg"
sources:
  - title: The Tanenbaum–Torvalds debate (1992), reprinted in Open Sources
    url: https://www.oreilly.com/openbook/opensources/book/appa.html
    kind: primary
  - title: LINUX is obsolete, comp.os.minix archive
    url: https://groups.google.com/g/comp.os.minix/c/wlhw16QWltI
    kind: primary
  - title: Linus Torvalds, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Linus_Torvalds
    kind: secondary
timeline:
  - { year: 1988, text: "Enters the University of Helsinki" }
  - { year: 1991, text: "Releases the first Linux prototypes" }
  - { year: 1992, text: "Debates kernel design with Andrew Tanenbaum" }
  - { year: 1994, text: "Releases Linux 1.0" }
  - { year: 2005, text: "Starts Git" }
awards:
  - { year: 2012, name: "Millennium Technology Prize" }
  - { year: 2014, name: "IEEE Computer Pioneer Award" }
  - { year: 2018, name: "IEEE Masaru Ibuka Consumer Electronics Award" }
---

## What they decided

Linux runs the file system, memory management and drivers together in one kernel program. In 1992 Andrew Tanenbaum called this "a giant step back into the 1970s". Torvalds answered that Linux "wins heavily on points of being available now", and that he would not have started if the GNU kernel had been ready.

## What they gave up

The better design on paper, by his own words: he agreed that "microkernels are nicer", and wrote that "from a theoretical (and aesthetical) standpoint" Linux loses. Tanenbaum's other complaint was that Linux was tied to one processor family. Torvalds replied that it was easy to port programs to Linux, which is a different kind of portability.

## Where it helps today

In a design review, separate "which is cleaner" from "which can people use this quarter". You can concede the first and still choose the second, as long as you say so out loud and write down what you conceded.
