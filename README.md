# engineers

エンジニアを「何を決め、何を捨てたか」で引けるサイト。英語が既定で、日本語に切り替えられる。

## 動かす

```sh
npm install
npm run dev      # http://localhost:4321/engineers/
npm run build    # 型と内容の検査、dist/ への出力
npm test         # dist/ の検査。build のあとに実行する
```

`main` に push すると GitHub Actions が GitHub Pages に公開する。リポジトリの Settings で Pages の Source を GitHub Actions にしておく。

## 人物を追加する

`src/content/people/` に 2 つのファイルを置く。コードの変更は要らない。

`lovelace.md` (英語と、両言語で共通のデータ):

```markdown
---
name: Ada Lovelace
nameJa: エイダ・ラブレス
born: 1815
died: 1852
field: Theory
decision: One line. What did they choose?
gaveUp: One line. What did it cost?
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

## What they gave up

## Where it helps today
```

`lovelace.ja.md` (日本語の文だけ):

```markdown
---
decision: 何を選んだかを 1 行で
gaveUp: 代わりに何を捨てたかを 1 行で
timeline:
  - 英語版と同じ順番で
awards:
  - 英語版と同じ順番で
todo:
  - 英語版と同じ順番で
---

## 何を決めたか

## 何を捨てたか

## 今の仕事のどこに効くか
```

- `born`、`died`、`photo`、`timeline`、`awards`、`todo` は省略できる。分からない年は書かない。
- `sources` の `kind` は `primary` (原典)、`own-words` (本人が後から語ったもの)、`secondary` (二次情報)。URL の文字列だけでもよい。
- 見出しの文言と順番は固定。違っていたり、英日で項目数が合わなかったり、片方のファイルがなかったりするとビルドが止まる。
- 既存の `field` と `tags` を優先して使う。新しいものを足したら `src/data/labels.ja.json` に日本語名を書く。なければ英語のまま表示される。

### 写真

自由なライセンスの写真だけを使う。Wikimedia Commons のファイルページで撮影者とライセンスを確認し、画像を `src/assets/people/` に置いて、英語のファイルに次を足す。なければ省略する。イニシャルが表示される。

```yaml
photo:
  src: ../../assets/people/lovelace.jpg
  author: "Photographer"
  license: "CC BY-SA 4.0"
  licenseUrl: https://creativecommons.org/licenses/by-sa/4.0
  page: "https://commons.wikimedia.org/wiki/File:..."
```

AI で生成した肖像は使わない。

## 書き方の基準

1. **何を決めたか**: 代表的な判断、設計、主張を 1 つだけ選ぶ。経歴の要約にしない。
2. **何を捨てたか**: その判断と引き換えに諦めたもの、反対された点を書く。本人が代償を認めている文があれば、それを優先する。
3. **今の仕事のどこに効くか**: 具体的な場面で 1〜2 文。
4. **出典**: 原典、論文、本人の文章にリンクする。二次情報しかなければすべて `secondary` にする。その旨がページに自動で出る。

守ること:

- 出典で確認できたことだけを書く。確認できないことは `todo` に残す。
- 引用は出典の文字どおりに写す。出典のない名言は載せない。
- 裏の取れない有名な話は「逸話として知られる」と明記する。
- 共同の成果は、共同だと書く。
- 人物に順位を付けない。一覧はファイル名の順に並ぶ。

## 写真の権利

`src/assets/people/` の写真は、それぞれの撮影者のライセンスに従う。撮影者とライセンスは各人物のページと一覧の末尾に出る。
