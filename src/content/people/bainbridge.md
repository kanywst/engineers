---
name: Lisanne Bainbridge
nameJa: リザンヌ・ベインブリッジ
field: Safety and human error
decision: Design automation around the person who must take over when it fails
gaveUp: The idea that automating a job removes the need for skilled people
moment: "1983. Machines are taking over the easy parts of the job. A person still has to step in when they fail."
refused: "Automate the job, and stop training people for it"
why: "Skills fade without practice, and what is left for the person is the hard part."
objectCaption: "The autopilot controls of an Airbus A340."
object:
  src: ../../assets/objects/bainbridge.jpg
  author: "Kiko Alario Salom"
  license: "CC BY 2.0"
  licenseUrl: https://creativecommons.org/licenses/by/2.0/
  page: "https://commons.wikimedia.org/wiki/File:A340_FCU.jpg"
ground: "#abb9d0"
figure: "An automatic loop that still passes through a person. In red, the closed loop that would need nobody."
tags: [automation, human error, failure]
sources:
  - title: Ironies of Automation, Automatica 19(6) (1983)
    url: https://ckrybus.com/static/papers/Bainbridge_1983_Automatica.pdf
    kind: primary
  - title: CV and bibliography on the author's site
    url: https://www.complexcognition.co.uk/2022/01/cv-bibliography.html
    kind: own-words
  - title: Award recipients since the 1970s, Chartered Institute of Ergonomics and Human Factors
    url: https://ergonomics.org.uk/professional-development/awards/lifetime-achievement-award-for-academic-research.html
    kind: secondary
timeline:
  - { year: 1968, text: "Leaves a research post and starts teaching psychology at the University of Reading" }
  - { year: 1972, text: "Receives a PhD from the University of Bristol" }
  - { year: 1980, text: "Moves to University College London" }
  - { year: 1983, text: "Publishes Ironies of Automation" }
  - { year: 1992, text: "Takes early retirement" }
awards:
  - { year: 1976, name: "Bartlett Medal, Ergonomics Research Society" }
todo:
  - "Year of birth. The CV and About page on the author's site do not give it, and neither do Wikidata, the French national library or the Library of Congress (checked December 2026)."
  - A photo with a free license.
---

## What they decided

Automate the easy parts of a job and the person is left with the hard ones: watching for rare faults and taking over when things go wrong. Bainbridge pointed out that skills fade without practice. Citing earlier studies of vigilance, she added that nobody can stay alert for more than about half an hour when very little happens.

## What they gave up

The designer's hope of removing the operator from the system. People who must still take over need time at the controls or in a simulator, and the most successful systems, where they rarely step in, "may need the greatest investment in human operator training". The paper suggests hands-on control for a short period in each shift and, if that sounds laughable, practice in a simulator.

## Where it helps today

If deploys, failover or code changes run by themselves, ask who can do them by hand and when they last did, and schedule that practice. Make the automation show what it is doing as well as whether it is healthy.
