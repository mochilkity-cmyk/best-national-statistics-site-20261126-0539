# Nusara Statistics

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mochilkity-cmyk/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mochilkity-cmyk/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for the Republic of Nusara — a fictional island
nation — built for the make.fun bounty
[“Make the best national statistics site”](https://make.fun/c/best-national-statistics-site-20261126-0539).

The site is plain static files under `app/` with no build step and no
network request: it opens in desktop Chrome and on a phone, works offline,
and every figure names its source and year. Nine sections, reached by links
in the navigation: Home (key indicators, population chart, latest releases),
Population, Economy, Labour, Prices, Health, Education, Regions (a sortable
province table and a province picker), and Sources & methods.

Charts are hand-drawn SVG from the datasets in `app/data.js` — no chart
library, no framework — so the first load is small: `index.html`,
`style.css` and four small ES modules.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly in a browser.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored `vendor/makefun-frontend.ts`.

## Screenshots

`screenshots/` holds four real renders of the site's own code: the home page
on desktop (cover), the economy page, the regions page, and the home page at
a phone's size (390 × 844).

## Figures

Nusara is fictional, and so are its statistics — the site's own dataset,
written in `app/data.js` and attributed throughout to the (fictional)
Nusara Statistics Office, with the release and year named beside each figure.
