# Engineers

![A black lizard holding its own severed red tail in its mouth](public/logo.svg)

![A punched card that reads GOTO 43, beside the question what to do about go to and two options to pick from](public/og/en/site.jpg)

Barbara Liskov designed a language around data types and left out inheritance. Ken Thompson took simplicity over speed. Tim Berners-Lee let links break so that the web could grow.

This site looks up engineers by one decision each: what they chose, what it cost them, and where the same choice turns up in work today. The first page puts you in their place: read the situation, pick an option, and see what the engineer did. Almost every person comes with a photo of an object that goes with the story, such as the first web server or a printout of the Apollo software. Every page links to its sources, papers and first-hand accounts where they exist.

**Site: <https://kanywst.github.io/engineers/>** (English, with Japanese at [/ja/](https://kanywst.github.io/engineers/ja/))

## Adding a person

Put two files in `src/content/people/`. No code needs to change.

`lovelace.md` holds the English text and everything the two languages share:

```markdown
---
name: Ada Lovelace
nameJa: エイダ・ラブレス
born: 1815
died: 1852
field: Theory
decision: One line. What did they choose?
gaveUp: One line. What did it cost?
moment: One or two sentences. The situation before the decision, told to the reader as "you".
refused: One line. The option that was turned down, worded like the decision.
why: One or two sentences. Why this person chose as they did.
ground: "#c9c3b4"
tags: [abstraction, definitions]
sources:
  - title: Title of the paper (year)
    url: https://example.com/paper.pdf
    kind: primary
timeline:
  - { year: 1843, text: "What happened" }
awards:
  - { year: 1900, name: "Name of the award" }
todo:
  - What is still unconfirmed.
---

## What they decided

Text.

## What they gave up

Text.

## Where it helps today

Text.
```

`lovelace.ja.md` holds the Japanese text only, with lists in the same order as the English file:

```markdown
---
decision: 何を選んだかを1行で
gaveUp: 代わりに何を捨てたかを1行で
moment: 決める前の状況を、読む人に向けて1、2文で
refused: 選ばなかったほうを、decision と同じ言い方で1行で
why: その人がそう決めた理由を1、2文で
timeline:
  - 何が起きたか
awards:
  - 賞の名前
todo:
  - まだ確認できていないこと。
---

## 何を決めたか

本文。

## 何を捨てたか

本文。

## 今の仕事のどこに効くか

本文。
```

- `born`, `died`, `photo`, `timeline`, `awards` and `todo` are optional. Leave out a year you cannot confirm. If that is the birth year, say in `todo` which sources you checked.
- `moment` and `why` say nothing the page or its sources do not support.
- `ground` is a colour taken from the photo. Black text is set on it, so keep it light; the browser checks measure the contrast.
- `kind` is `primary` (the paper, code or document itself), `own-words` (the person looking back) or `secondary`. A source can also be a bare URL.
- The headings and their order are fixed. The build stops if they differ, if one of the two files is missing, or if the lists differ in length.
- Reuse the existing `field` and `tags` where one fits. Give a new one its Japanese name in `src/data/labels.ja.json`; until then the Japanese page shows the English word.
- The list runs from the earliest birth year to the latest, with unknown years last. It is not a ranking.

### Photo of an object

Show something real from the story: the machine, the paper, the place. Follow the license rules under [Portraits](#portraits), put the image in `src/assets/objects/`, and add this to the English file. A person needs an object, a portrait, or both.

```yaml
objectCaption: "What it is, and what it has to do with the decision."
object:
  src: ../../assets/objects/lovelace.jpg
  author: "Photographer"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0/
  page: "https://commons.wikimedia.org/wiki/File:Example.jpg"
```

The Japanese file needs its own `objectCaption`. Three lines are optional: `fit: contain` shows the whole photo instead of filling half of the page, `focus: "50% 10%"` says which part to keep when it is cropped, and `cutout: true` tells readers that you removed the background.

### Drawing

A drawing shows the decision itself, not the person. It appears on the person's page, under the text. Save it as `lovelace.svg` next to the two text files, and add a `figure` line to both of them that says what is drawn and what the red part means:

```yaml
figure: "What the drawing shows. In red, what was given up."
```

The site colours the shapes, so the file holds classes and no colours of its own. Shapes without a class are drawn as a black line.

| Class | Result |
| --- | --- |
| `fill` | filled |
| `cut` | red: what was given up |
| `dash` | dotted |
| `thick` | a thick line |
| `paper` | filled with the background colour |
| `hole`, `gap` | cut out of the shape below |
| `cutt`, `inv` (text) | red, background colour |

Fit the `viewBox` to the drawing, and keep red for the cost only. A person without a drawing still gets a page.

### Portraits

Use only photos with a free license. Check the author and license on the Wikimedia Commons file page, put the image in `src/assets/people/`, and add this to the English file. No AI-generated portraits.

```yaml
photo:
  src: ../../assets/people/lovelace.jpg
  author: "Photographer"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0
  page: "https://commons.wikimedia.org/wiki/File:Example.jpg"
```

## Writing criteria

1. **What they decided**: one decision, design or claim. Not a career summary.
2. **What they gave up**: what the decision cost, or who objected and why. If the person admitted the cost, use that.
3. **Where it helps today**: a concrete situation, in one or two sentences.
4. **Sources**: link to the original paper or the person's own words. If only secondary sources exist, mark them all `secondary` and the page says so.

Also:

- Write only what a source confirms. Put the rest in `todo`.
- Copy quotes exactly. No quote without a source.
- Label a famous story that cannot be confirmed as a story people tell (「逸話として知られる」 in Japanese).
- Name the people who shared the work or the award.
- Do not rank people.

Corrections are welcome as issues or pull requests, especially a source that contradicts a page.

## Working on the site

Needs Node.js 22.23.4 or later.

```sh
npm ci
npm run dev                      # http://localhost:4321/engineers/
npm run ci                       # types, content rules, build, page checks
npx playwright install chromium  # once, for the two below
npm run e2e                      # browser checks against dist/
npm run og                       # redraw the share cards from dist/ (add -- lovelace for one person)
```

A push to `main` publishes the site.

## License

Text under [CC BY-SA 4.0](LICENSE-CONTENT). Code under [MIT](LICENSE). Each photo in `src/assets/people/` and `src/assets/objects/`, and the share cards made from them in `public/og/`, keep the photographer's license, shown on that person's page.
