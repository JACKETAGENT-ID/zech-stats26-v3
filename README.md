# Europe in Numbers — Statistics of the 27 EU Member States

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/zech-stats26-v3/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/zech-stats26-v3/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)


A national statistics site for the European Union: population, GDP, GDP per capita,
unemployment, median household income, renewable energy share and life expectancy for
every one of the 27 member states, each figure with its source and reference year.

## What it does

- **Overview (`#/`):** EU headline figures (450.4 million people, €17.9 trillion GDP,
  5.9% unemployment, 81.7 years life expectancy), bar charts of the largest populations,
  biggest economies and greenest energy mixes, top-5 lists, and a sortable, searchable
  table of all 27 countries.
- **Country profiles (`#/country/DE` …):** six stat cards with the country's EU rank and
  a verdict against the EU average, a chart of renewable energy vs the EU average, a full
  indicator table with source and year, links to compare with Germany or France, and links
  to countries of a similar size.
- **Comparison tool (`#/compare`):** pick any two member states and see every indicator
  side by side, with the better value highlighted in green.
- **Sources & method (`#/about`):** every Eurostat dataset named, with reference years.

## Data

Rounded Eurostat figures. Population and GDP: 2024. Unemployment: 2024. Median income,
renewable share and life expectancy: 2023. EU totals are Eurostat EU-27 aggregates.
Figures are rounded for readability; see the About page for dataset codes.

## How it is built

A static site under `app/` — no build step, no network requests, no libraries. All data
lives in `app/data.js`, charts are hand-drawn SVG from `app/charts.js`, and pages are
rendered by `app/main.js` from hash routes. Works offline in any modern browser, on
desktop and on a phone.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

## License

MIT — see `LICENSE`.
