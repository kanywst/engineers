<img src="public/logo.svg" alt="A black lizard holding its own severed red tail in its mouth" width="150" align="right">

# Engineers

![A punched card that reads GOTO 43, beside the question what to do about go to and two options to pick from](public/og/en/site.jpg)

Engineers is a site that looks up engineers by one decision each: what they chose, what it cost them, and where the same choice turns up in work today. Barbara Liskov, for example, designed a language around data types and left out inheritance. On the first page you read the situation, pick an option, and see what the engineer did.

**Site: <https://kanywst.github.io/engineers/>** (English, with Japanese at [/ja/](https://kanywst.github.io/engineers/ja/))

Every page links to its sources, with papers and first-hand accounts where they exist, and lists what is still unconfirmed. If a source contradicts a page, please open an [issue](https://github.com/kanywst/engineers/issues). To add a person, see [CONTRIBUTING.md](CONTRIBUTING.md).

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
