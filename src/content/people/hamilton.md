---
name: Margaret Hamilton
nameJa: マーガレット・ハミルトン
born: 1936
died: 2026
field: Software engineering
decision: Write flight software that expects people and hardware to make mistakes
gaveUp: The simpler program that trusts a trained crew
moment: "An astronaut could start the pre-launch program in mid-flight. You are told that a trained crew would never do that."
refused: "Trust the crew, and keep the program simple"
why: "Hamilton’s daughter had already crashed a simulation that way. On Apollo 8 an astronaut did select that program in flight."
objectCaption: "Hamilton beside printouts of the Apollo software that she and her team at MIT wrote, 1969."
object:
  src: ../../assets/objects/hamilton.jpg
  author: "Draper Laboratory, restored by Adam Cuerden"
  license: "Public domain"
  page: "https://commons.wikimedia.org/wiki/File:Margaret_Hamilton_-_restoration.jpg"
  focus: "50% 10%"
ground: "#c6cbca"
figure: "Jobs before and after a restart. The vital ones carry on; in red, the ones that are dropped."
tags: [failure, human error, reliability]
sources:
  - title: "In Their Own Words: Margaret Hamilton on Her Daughter's Simulation, Hack the Moon"
    url: https://wehackthemoon.com/people/margaret-hamilton-her-daughters-simulation
    kind: own-words
  - title: "Recalling the 'Giant Leap', MIT News (2009)"
    url: https://news.mit.edu/2009/apollo-vign-0717
    kind: own-words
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
---

## What they decided

Hamilton's daughter Lauren, playing astronaut, crashed a simulation by selecting P01, the pre-launch program, in mid-flight. Hamilton wanted code that would catch that mistake on a real mission. The team also prepared for hardware faults: the computer could restart and pick up the vital jobs. On Apollo 11 the same mechanism dealt with an overload. Don Eyles, who worked on the landing software, credits the underlying job scheduler to Hal Laning.

## What they gave up

The fix was refused at first, because trained astronauts would not make that mistake. Hamilton could only add a program note telling them not to select P01 in flight. On Apollo 8 Jim Lovell did, and the change went in afterwards. Restart protection also meant more work: programmers had to make sure the software kept its restart tables up to date as it ran.

## Where it helps today

If a reviewer says "No one would ever do that", add the guard anyway. Decide in advance which work to drop under overload.
