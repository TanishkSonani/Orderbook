# Third-party notices and provenance

## TradingView Lightweight Charts

The browser uses TradingView Lightweight Charts 5.3.0, vendored in `public/assets/vendor/`.

- Project: https://github.com/tradingview/lightweight-charts
- Upstream license: Apache License 2.0; retained at [public/assets/vendor/LICENSE](public/assets/vendor/LICENSE).
- Upstream notice: [public/assets/vendor/NOTICE](public/assets/vendor/NOTICE).
- TradingView attribution remains visible in the application/charts.

## Fonts

The locally served fonts are Inter Tight, JetBrains Mono and Barlow Condensed. Their SIL Open Font License texts are retained alongside the font files:

- [Inter Tight](public/assets/fonts/InterTight-OFL.txt)
- [JetBrains Mono](public/assets/fonts/JetBrainsMono-OFL.txt)
- [Barlow Condensed](public/assets/fonts/BarlowCondensed-OFL.txt)

## Terminal presentation

The terminal presentation modules, styles and SVG icon sprite were adapted from OrderBlock frontend materials reviewed during owner-directed development. This repository contains a local market adapter and independently implemented analytics; it does not contain OrderBlock's private backend, account credentials or course videos, and does not claim its private formulas were recovered.

## Data references

The membership manifest cites NSE's public F&O market-lot file and industry reference. Yahoo candles are fetched at runtime. Runtime price caches are not committed as a market-data dataset. The product screenshots show the historical reference session identified in the gallery; journal records in screenshots/examples are fictional.

## Project-wide license

No project-wide license has been selected. Upstream components retain their own licenses; this notice does not relicense them or establish a license grant for adapted presentation materials.
