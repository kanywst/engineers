---
name: Linus Torvalds
nameJa: リーナス・トーバルズ
born: 1969
field: Operating systems
decision: Keep the monolithic kernel that works now
gaveUp: The cleaner microkernel design
moment: "1992. Andrew Tanenbaum tells you in public that your kernel is “a giant step back into the 1970s”."
refused: "Rebuild it as a cleaner microkernel"
why: "Torvalds agreed that “microkernels are nicer”, but answered that Linux “wins heavily on points of being available now”."
objectCaption: "Floppy disks with Linux 0.12, made for distribution in Australia."
object:
  src: ../../assets/objects/torvalds.jpg
  author: "Shermozle"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0/
  page: "https://commons.wikimedia.org/wiki/File:Linux_0_12.jpg"
  focus: "50% 0%"
ground: "#e0a562"
figure: "The whole kernel in one block. In red, the same parts as separate servers around a small core."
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
  - title: Linus Torvalds, University of Helsinki
    url: https://www.cs.helsinki.fi/u/kutvonen/index_files/Linus.Torvalds/
    kind: secondary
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
  - { year: 2012, name: "Millennium Technology Prize (one of two winners, with Shinya Yamanaka)" }
  - { year: 2014, name: "IEEE Computer Society Computer Pioneer Award" }
  - { year: 2018, name: "IEEE Masaru Ibuka Consumer Electronics Award" }
---

## What they decided

Linux runs the file system, memory management and drivers together in one kernel program. In 1992 Andrew Tanenbaum called this "a giant step back into the 1970s". Torvalds answered that Linux "wins heavily on points of being available now", and that he would not have started if the GNU kernel had been ready.

## What they gave up

Torvalds agreed that "microkernels are nicer", and wrote that "from a theoretical (and aesthetical) standpoint" Linux loses. Tanenbaum also objected that Linux was tied to one processor family. Torvalds accepted that his design "makes the kernel proper unportable" and called this an "acceptable trade-off" for a much simpler one. What he claimed was that programs were easy to port to Linux.

## Where it helps today

In a design review, separate "which is cleaner" from "which can people use this quarter". If you lose the first argument and still make the second choice, say in the review that this is what you are doing.
