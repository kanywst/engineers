---
name: Margaret Hamilton
nameJa: マーガレット・ハミルトン
born: 1936
died: 2026
field: Software engineering
decision: Write flight software that expects people and hardware to make mistakes
gaveUp: The simpler program that trusts a trained crew
tags: [failure, human error, reliability]
photo:
  src: ../../assets/people/hamilton.jpg
  author: "Daphne Weld Nichols"
  license: "CC BY-SA 3.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/3.0
  page: "https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_1995.jpg"
sources:
  - title: Margaret Hamilton, computing pioneer, dies at 90, MIT News (2026)
    url: https://news.mit.edu/2026/margaret-hamilton-computing-pioneer-dies-1007
    kind: secondary
  - title: Computers in Spaceflight, chapter 2-6, NASA
    url: https://www.nasa.gov/wp-content/uploads/static/history/computers/Ch2-6.html
    kind: secondary
  - title: Don Eyles, Tales from the Lunar Module Guidance Computer
    url: https://www.doneyles.com/LM/Tales.html
    kind: secondary
  - title: Margaret Hamilton, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/Margaret_Hamilton_(software_engineer)
    kind: secondary
timeline:
  - { year: 1959, text: "Starts working at MIT" }
  - { year: 1968, text: "P01 is started by mistake during Apollo 8" }
  - { year: 1969, text: "Apollo 11 lands despite computer overload alarms" }
  - { year: 1976, text: "Co-founds Higher Order Software" }
  - { year: 1986, text: "Founds Hamilton Technologies" }
awards:
  - { year: 1986, name: "Augusta Ada Lovelace Award" }
  - { year: 2003, name: "NASA Exceptional Space Act Award" }
  - { year: 2016, name: "Presidential Medal of Freedom" }
todo:
  - A first-hand text by Hamilton. This page rests on secondary sources only.
---

## What they decided

Hamilton's young daughter crashed a simulator by starting a pre-launch program, P01, in mid-flight. Hamilton proposed code to block that mistake on a real mission. The wider design followed the same line: after an overload the Apollo computer restarted and resumed the jobs that mattered. That was team work; Don Eyles credits the underlying job scheduler to Hal Laning.

## What they gave up

Simplicity, and at first the argument. The fix was refused because trained astronauts would not make that mistake; on Apollo 8, Jim Lovell did, and the change went in afterwards. Restart protection also had a running cost: programmers had to keep the restart tables correct by hand.

## Where it helps today

"No one would ever do that" in a review is a reason to add the guard, not to skip it. Decide in advance which work gets dropped under overload, because the system will drop something either way.
