---
name: John von Neumann
nameJa: ジョン・フォン・ノイマン
born: 1903
died: 1957
field: Computer architecture
decision: Keep instructions and data in one memory, and do one operation at a time
gaveUp: Speed from doing things in parallel
figure: "Instructions and numbers share one memory, with one path to the processor. In red, the parallel paths the design does without."
tags: [simplicity, performance]
photo:
  src: ../../assets/people/von-neumann.png
  author: "Los Alamos National Laboratory"
  license: "Attribution"
  page: "https://commons.wikimedia.org/wiki/File:JohnvonNeumann-LosAlamos.gif"
sources:
  - title: First Draft of a Report on the EDVAC (1945), archive.org scan
    url: https://archive.org/stream/firstdraftofrepo00vonn/firstdraftofrepo00vonn_djvu.txt
    kind: primary
  - title: John Backus, Can Programming Be Liberated from the von Neumann Style? (1978)
    url: https://www.cs.cmu.edu/~crary/819-f09/Backus78.pdf
    kind: primary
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
todo:
  - Exactly which parts of the stored-program idea came from Eckert and Mauchly.
---

## What they decided

Von Neumann wrote the EDVAC draft as a consultant to a project led by J. Presper Eckert and John Mauchly, and the design builds on their work. The draft lists several jobs for memory, instructions and numbers among them, then says it is "tempting to treat the entire memory as one organ". It also asks for a device with "as few elements as possible", reached by "never performing two operations simultaneously" when doing so would cost many more parts.

## What they gave up

Doing one thing at a time is slower than working in parallel. The draft itself says the best balance depends on the vacuum tubes of the day and might not be the extreme version. In a paper published in 1978, John Backus named the narrow path between processor and memory the "von Neumann bottleneck", and argued that it had also narrowed how programmers think.

## Where it helps today

If a profile shows the CPU waiting on memory, reduce trips to memory before you speed up the arithmetic. And when you choose the simple serial version first, write down the hardware assumption that makes it the right choice, as the draft did.
