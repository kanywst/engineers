---
name: John von Neumann
nameJa: ジョン・フォン・ノイマン
born: 1903
died: 1957
field: Computer architecture
decision: Keep instructions and data in one memory, and do one operation at a time
gaveUp: Speed from doing things in parallel
moment: "1945. You are drafting a computer called EDVAC. It has to keep instructions and numbers somewhere."
refused: "Run several operations at once, for speed"
why: "The draft wanted as few parts as possible, and called it “tempting to treat the entire memory as one organ”."
objectCaption: "J. Robert Oppenheimer and von Neumann (right) with the computer of the Institute for Advanced Study, 1952."
object:
  src: ../../assets/objects/von-neumann.jpg
  author: "Jeremy Norman Collection of Images"
  license: "CC BY 4.0"
  licenseUrl: https://creativecommons.org/licenses/by/4.0/
  page: "https://commons.wikimedia.org/wiki/File:Oppenheimer_and_von_Neumann_in_front_of_the_IAS_machine.jpg"
ground: "#c9c3b4"
figure: "Instructions and numbers share one memory, with one path to the processor. In red, the parallel paths the design does without."
tags: [simplicity, performance]
sources:
  - title: First Draft of a Report on the EDVAC (1945), archive.org scan
    url: https://archive.org/stream/firstdraftofrepo00vonn/firstdraftofrepo00vonn_djvu.txt
    kind: primary
  - title: J. Presper Eckert, Disclosure of Magnetic Calculating Machine (1944), with a 1978 letter from John Mauchly
    url: https://archive.computerhistory.org/resources/text/Knuth_Don_X4100/PDF_index/k-8-pdf/k-8-u2775-Mauchly-letter-plus.pdf
    kind: primary
  - title: John Backus, Can Programming Be Liberated from the von Neumann Style? (1978)
    url: https://www.cs.cmu.edu/~crary/819-f09/Backus78.pdf
    kind: primary
  - title: Haigh, Priestley and Rope, Reconsidering the Stored-Program Concept, IEEE Annals of the History of Computing
    url: http://www.tomandmaria.com/Tom/Writing/ReconsideringTheStoredProgramConcept.pdf
    kind: secondary
  - title: John von Neumann, MacTutor, University of St Andrews
    url: https://mathshistory.st-andrews.ac.uk/Biographies/Von_Neumann/
    kind: secondary
  - title: John von Neumann, Wikipedia (timeline and awards)
    url: https://en.wikipedia.org/wiki/John_von_Neumann
    kind: secondary
timeline:
  - { year: 1927, text: "Qualifies as a lecturer at the University of Berlin" }
  - { year: 1944, text: "Publishes Theory of Games and Economic Behavior with Oskar Morgenstern" }
  - { year: 1945, text: "Writes the First Draft while consulting on the EDVAC project" }
awards:
  - { year: 1938, name: "Bôcher Memorial Prize" }
  - { year: 1956, name: "Medal of Freedom" }
  - { year: 1956, name: "Enrico Fermi Award" }
---

## What they decided

Von Neumann wrote the EDVAC draft as a consultant to a project led by J. Presper Eckert and John Mauchly, and the design builds on their work. A memo by Eckert dated January 1944 already proposed setting up a machine's programming on magnetic or etched discs. Who deserves credit for which idea in the draft is still debated. The draft lists several jobs for memory, instructions and numbers among them, then says it is "tempting to treat the entire memory as one organ". It also asks for a device with "as few elements as possible", reached by "never performing two operations simultaneously" when doing so would cost many more parts.

## What they gave up

Doing one thing at a time is slower than working in parallel. The draft itself says the best balance depends on the vacuum tubes of the day and might not be the extreme version. In a paper published in 1978, John Backus named the narrow path between processor and memory the "von Neumann bottleneck", and argued that it had also narrowed how programmers think.

## Where it helps today

If a profile shows the CPU waiting on memory, reduce trips to memory before you speed up the arithmetic. And when you choose the simple serial version first, write down the hardware assumption that makes it the right choice, as the draft did.
