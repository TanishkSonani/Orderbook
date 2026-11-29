# Orderbook

**See the NSE F&O stock universe. Find directional strength. Inspect order-block zones. Review your process.**

[![Checks](https://github.com/TanishkSonani/Orderbook/actions/workflows/ci.yml/badge.svg)](https://github.com/TanishkSonani/Orderbook/actions/workflows/ci.yml)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![Version](https://img.shields.io/badge/version-1.8.2-5B6EF5)
![Runtime dependencies](https://img.shields.io/badge/runtime_dependencies-0-009C6D)

Orderbook is a local-first market analysis terminal for traders who want one view of **all current NSE F&O-eligible stocks**, rather than a handpicked watchlist. It combines market breadth, sector participation, ranked setups, interactive price charts and a trading journal.

![Orderbook dark terminal showing the full F&O scan, directional flow, ranked stocks and six setup cards](docs/screenshots/terminal-dark.png)

[Get started](setup.md) · [Trader guide](docs/trader-guide.md) · [Data & calculations](docs/data-and-calculations.md) · [Developer guide](docs/developer-guide.md) · [All screenshots](docs/screenshots/README.md)

## What you can do

| Feature | What it helps you see |
| --- | --- |
| Full F&O stock scan | Every eligible stock in NSE's current individual-stock derivatives list, with an explicit loaded/eligible count. |
| Market flow terminal | Bullish/bearish participation, sector context, directional connections and ranked stock profiles. |
| Order-block charts | Current and historical price bands, origin candles, confirmation times, VWAP, invalidation and projected targets. |
| Sector report | Majority-based UP/DOWN breadth, with descending average-return or normalized-strength ranking. |
| Ranked setups | Conviction sorting, minute-to-minute rank movement, top-ten entry highlights, filters and stock drill-down. |
| Watchlist | A browser-local shortlist that survives reloads. |
| Risk calculator | Cash-equity position sizing from capital, entry, stop and risk budget. |
| Trading journal | Long/short trades, fees, net P&L, equity, drawdown, a monthly calendar and CSV import/export. |
| Flexible workspace | Light/dark modes, a collapsible sidebar, focus view and responsive layouts. |
| Alternative data | Import one session of your own CSV/JSON candles, or explicitly select the synthetic demo. |

**Coverage is visible, not assumed.** The documented run loaded **218/218 F&O stocks** for **27 November 2026**. Membership and provider availability change over time. Missing stocks are named, partial coverage is labelled, and old sessions are not mixed into a newer session.

## A trading workflow

1. **Check the session and coverage.** Confirm the date, source and loaded/eligible count before interpreting the board.
2. **Read participation.** Start with the Home distribution and sector breadth to understand the selected universe.
3. **Shortlist.** Use the terminal and ranked setups to find directional candidates. The display supports up to 20 contenders and three qualifying picks per side.
4. **Inspect the zone.** Hover a setup card and click anywhere on the popup to open the detailed chart. Review the band, VWAP, invalidation and risk/reward.
5. **Size and record.** Use the risk calculator, then record your own decision and outcome in the journal.

Orderbook does **not** place orders or connect to a brokerage account.

## Product tour

### Start with the whole board

Home brings together market participation, qualifying picks, the journal summary and sector breadth.

![Home dashboard with market distribution, bullish and bearish picks, journal summary and sectors](docs/screenshots/home-dark.png)

Sector **UP/DOWN** follows the number of advancing versus declining constituents, rather than simply the sector's average percentage move. Equal counts are **NEUTRAL**. The compact report shows the strongest three and weakest three; the expanded report keeps descending order.

<details>
<summary>See the expanded sector report</summary>

![Full sector report sorted strongest to weakest, including constituent breadth and average change](docs/screenshots/sector-report-light.png)

</details>

### Inspect actual price bands

Both bullish and bearish popups show the detected order-block low/high range and historical bands. Clicking the popup opens the complete stock view.

| Bullish setup | Bearish setup |
| --- | --- |
| ![Bullish order-block popup with price band, VWAP and levels](docs/screenshots/order-block-bullish.png) | ![Bearish order-block popup with price band, VWAP and levels](docs/screenshots/order-block-bearish.png) |

The detailed chart uses locally vendored **TradingView Lightweight Charts 5.3.0**, with native pan, zoom, crosshair and timeframe controls. Changing the display interval does not change the five-minute zone detector.

![Expanded stock chart with order-block bands, VWAP, targets and cash-equity risk sizing](docs/screenshots/stock-details-light.png)

### Turn observations into a shortlist

![Ranked order-block setups with conviction controls and a searchable stock table](docs/screenshots/ranked-setups-dark.png)

The liquidity board adds estimated volume-at-price profiles. These are **candle-derived estimates**, not exchange order-book depth or observed buyer/seller aggression.

<details>
<summary>See the liquidity board and watchlist</summary>

![Liquidity board with candle-derived volume profiles](docs/screenshots/liquidity-profiles-dark.png)

![Watchlist of selected stocks saved in the browser](docs/screenshots/watchlist-dark.png)

</details>

### Review the process

Record fees as well as entry/exit prices. The journal calculates closed-trade net results, daily equity/drawdown, expectancy, profit factor and calendar summaries.

**The following screenshot contains fictional documentation trades. It is not a trading record or a performance claim.**

![Trading journal showing fictional demonstration trades, equity, drawdown, statistics and a monthly calendar](docs/screenshots/journal-demo-dark.png)

### Choose your theme and screen size

![Light-mode terminal with the same universe, charts and setup cards](docs/screenshots/terminal-light.png)

| Mobile Home | Mobile terminal | Mobile stock details |
| --- | --- | --- |
| ![Home on a narrow mobile viewport](docs/screenshots/mobile-home-light.png) | ![Responsive terminal stations on mobile](docs/screenshots/mobile-terminal-light.png) | ![Stock details on mobile](docs/screenshots/mobile-stock-details-light.png) |

The [screenshot gallery](docs/screenshots/README.md) also includes expanded navigation, settings and data-source controls.

## Faster loading in 1.7

Every page has a matching loading skeleton before its content is ready. Tables, cards, journal summaries, forms and popup charts keep their layout while loading; completed empty states and provider errors remain distinct. On phones the terminal paints the real market overview first, then builds lower chart sections when scrolled to or selected from navigation. Theme changes keep the moving effect canvas and particle state running. Market analysis runs off the main thread, Home shows breadth before picks finish ranking, and the terminal paints the flow before its setup cards. Native popup charts load on interaction intent; offscreen liquidity charts wait until needed. An early market overview, lossless compact candle transport and smaller fonts reduce loading delays. Stable placeholders reserve layout space; large chart builds yield between tasks. See [performance measurements and loading behavior](docs/performance.md).

## New in 1.6

- Immediate, consistent theme repaint across the terminal, charts and scrollbars.
- Full setup history with confirmation-time stop/target lines; current setup labels stay prominent.
- Home chart previews with two-column stats on desktop hover and phone tap.
- NSE 2026 holiday/special-session handling, minute-boundary refresh scheduling and visible candle freshness.
- Rank movement, brief top-ten entry highlights, corporate-action-aware daily baselines and an optional sector-strength view.

## Run it locally

You need Git and **Node.js 22 or newer**. Node.js 24 is the locally tested runtime; CI checks Node.js 22 and 24. Browser assets and charting dependencies are already included, so **no package installation is required to run the app**.

```bash
git clone https://github.com/TanishkSonani/Orderbook.git
cd Orderbook
npm start
```

Open **http://localhost:5173**. On Windows, you can also double-click `start.cmd` or run `npm.cmd start` in PowerShell.

The first scan needs internet access and may take a few minutes. Later starts show the saved session before attempting a refresh. See [setup.md](setup.md) for alternative ports, offline use, backups and troubleshooting.

## Understand the data

- **Universe:** NSE's official individual-stock F&O market-lot file; index derivatives are excluded. The backend revalidates an aged list during a scan and retains the last verified list on failure.
- **Prices:** Yahoo Finance minute candles, with daily history for the ranking baseline. Requests are paced, cached and subject to provider throttling.
- **Analytics:** independently implemented calculations from the loaded candles. The exact private formulas of the visual reference product have not been recovered.
- **Order blocks:** completed five-minute structure breaks with a volume filter, using the last opposite candle's wick range. The [calculation guide](docs/data-and-calculations.md#order-block-detection) describes the complete rule.
- **Scope:** cash-equity candles for F&O-eligible stock underlyings. This is **not** every futures/options contract, the entire cash market, tick-by-tick exchange data, actual depth or verified institutional order flow.
- **OI signals:** Yahoo does not provide derivatives open-interest changes through this adapter. Cards therefore show **LONG SETUP / SHORT SETUP**, rather than inventing buildup or covering signals.

## For developers

The application uses native ES modules, a small Node HTTP server and the built-in Node test runner. There is no framework build step, database or runtime npm dependency.

```bash
npm test
npm run check
```

The current release includes **84 tests** covering candle validation, session isolation, membership changes, coverage, order-block detection/display, ranking, journal calculations, sorting and stable data revisions.

```text
public/              Browser application, styles, fonts and vendored charts
server/              NSE universe, Yahoo adapter and cached market service
server.mjs           Local HTTP server and API routes
tests/               Deterministic Node tests
docs/                Trader/developer guides and product screenshots
examples/            Clearly labelled synthetic import examples
setup.md             Installation, operation and troubleshooting
```

Read the [developer guide](docs/developer-guide.md) for architecture, API contracts, storage and contribution checks.

## Current boundaries

Journal entries, watchlists and preferences are stored in the current browser. Imported market data lasts for the current tab session. There is no cloud sync, authentication, billing or order execution. The server binds to `127.0.0.1`; publishing this repository does not deploy the application.

Planned directions include a broker-backed live feed, derivatives OI/depth, historical storage and server-backed journal persistence. **Kotak Neo is not integrated in this release.**

## Utility priorities

| Priority | UI and logic work | Status |
| --- | --- | --- |
| Must have | Explain conviction with the actual score contributions, rank basis, pick exclusions and unavailable evidence. | Shipped in 1.8.0 |
| Must have | Keep stock detail navigation in the opened board/sector order, stable across refreshes, with clear boundaries. | Shipped in 1.8.0 |
| Must have | Explain return baselines and sector aggregation; exclude unmeasured returns from breadth. | Shipped in 1.8.0; mean, median and normalized-strength views available |
| Must have | Preserve dynamic full-F&O membership, explicit coverage, real OHLC, completed-bar setup confirmation and no fabricated loading figures. | Existing safeguards retained |
| Must have next | Provider contract with explicit capabilities, symbol/expiry/unit validation, per-field provenance and genuine derivatives OI. | Planned; live derivatives features need a validated feed |
| Must have next | Responsive desktop chart geometry with readable minimum text sizes; compact board API with detailed candles on demand. | Partly shipped in 1.8.1: early overview and lossless compact full-market transport. Phone chart sections load on visibility/intent in 1.8.2. Detailed candles on demand and further desktop geometry work remain planned; scan coverage stays complete |
| Must have next | Persistent real-session recording for rank/setup review and reproducible history. | Planned; no synthetic reconstruction as historical evidence |
| Good to have | Nifty comparison overlay, optional small-move category and alternate scanner windows. | Planned; keep baselines explicit and choppiness separate from flatness |
| Good to have | Locally cached logos and an optional distribution-band overview. | Planned |
| Good to have | Exchange EOD reconciliation and historical derivatives statistics. | Planned; EOD archives cannot supply real intraday paths |

OI accumulation zones and option-chain levels will be labelled separately from structural order blocks and candle-derived profiles. The priorities are independently implemented in the existing application; the comparison repository's code and brand assets are not bundled.
