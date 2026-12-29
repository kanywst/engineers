---
name: Donald Knuth
nameJa: ドナルド・クヌース
born: 1938
field: Software engineering
decision: Freeze TeX, except for extremely serious bugs
gaveUp: Improving TeX itself any further
moment: "1990. TeX works, and like any complex system it could still be improved."
refused: "Keep improving it"
why: "He wanted TeX to give the same results a hundred years later."
objectCaption: "A reward cheque that Knuth signed in 1999. The payee is blurred and the bank numbers are changed."
object:
  src: ../../assets/objects/knuth.jpg
  author: "Donald Knuth"
  license: "Public domain"
  page: "https://commons.wikimedia.org/wiki/File:Knuth-check2.png"
  fit: contain
ground: "#b9c4ee"
figure: "TeX's version numbers, one digit closer to π each time. In red, the new versions that will never come."
tags: [compatibility, reliability]
photo:
  src: ../../assets/people/knuth.jpg
  author: "Alex Handy"
  license: "CC BY-SA 2.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/2.0
  page: "https://commons.wikimedia.org/wiki/File:Donald_Ervin_Knuth_(cropped).jpg"
sources:
  - title: The Future of TeX and METAFONT, TUGboat 11(4) (1990)
    url: https://tug.org/TUGboat/tb11-4/tb30knut.pdf
    kind: primary
  - title: Curriculum vitae, Stanford University
    url: https://www-cs-faculty.stanford.edu/~knuth/vita.pdf
    kind: own-words
  - title: Donald Knuth, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Donald_Knuth
    kind: secondary
timeline:
  - { year: 1963, text: "Completes the thesis Finite Semifields and Projective Planes" }
  - { year: 1969, text: "Joins the Stanford faculty" }
  - { year: 1990, text: "Announces that work on TeX has come to an end" }
  - { year: 1993, text: "Becomes professor emeritus" }
awards:
  - { year: 1971, name: "Grace Murray Hopper Award" }
  - { year: 1974, name: "Turing Award" }
  - { year: 1979, name: "National Medal of Science" }
  - { year: 1996, name: "Kyoto Prize" }
---

## What they decided

In 1990 Knuth announced that TeX and METAFONT would get no further changes except fixes for extremely serious bugs. He wanted them to give the same results a hundred years later. Each fix adds a digit to TeX's version number, which moves towards π.

## What they gave up

The note accepts that any complex system can be improved, and that TeX does not have the best answer to every problem. Knuth also refused to hand maintenance to anyone else: after his death, remaining bugs become permanent "features". People may build something better from the code, but must call it something else.

## Where it helps today

For a file format, a public API or a build tool others depend on, users may value stability more than new features. Say what will never change, let new work happen in add-ons around it, and give an incompatible successor a new name.
