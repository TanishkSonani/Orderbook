# Loading and responsiveness

Orderbook prioritizes useful market context and responsive controls. Faster animation never substitutes for missing candles or incomplete scan coverage.

## What loads first

1. The navigation and session status appear immediately. The terminal reserves its space with a graph-shaped skeleton: flow, ranking columns and hero cards, with no fabricated stock figures.
2. Home shows real breadth and sectors from available candles while the worker ranks setups. Pending picks say **Ranking setups**, rather than presenting an unfinished scan as a final result.
3. Opening the terminal loads its frame. The market pulse and flow paint before the ranked profiles and hero cards. The initial reveal is short; the longer introduction remains available through replay.
4. Native popup/detail chart code warms during idle time after visible content is ready, or loads on demand. A chart placeholder holds its space while it loads. Data-saving preferences disable speculative chart warming.
5. Liquidity profiles draw near the viewport. Scrolling brings the next profiles into view without calculating every offscreen canvas at once.

The terminal frame is not loaded merely because Home is open. Hovering or focusing its navigation link can fetch its resources in advance.

## Main-thread work

Ranking and order-block calculations run in a module worker. The worker returns computed metadata; the application reuses the original candle arrays rather than copying them back. Rapid updates coalesce, and a superseded calculation cannot replace a newer source or replay position. Browsers without workers use short cooperative chunks.

The terminal consumes analyzed candles directly. It no longer constructs synthetic paths, volume and OI before replacing those values with the actual adapter data. Theme changes retain fitted geometry, chart ranges, the effect canvas and particle positions. They use live surface transitions rather than a frozen page snapshot. Static flow layers are cached for the two palettes on the current data/layout; a new market revision or resize discards that cache. The first uncached palette still requires preparation; one local check measured 247 ms, followed by 38–58 ms for cached switches. Hidden tabs and inactive terminal views suspend the desktop animation loop until visible again.

## Transfer and caching

- True WOFF2 subsets replace the large TrueType files previously served under `.woff2` filenames. Latin text, rupee, punctuation and common chart symbols are retained; other scripts use browser fallback fonts.
- Critical fonts preload and use `font-display: swap`.
- Large JSON and text responses negotiate gzip. Market responses retain `no-store`; static resources use validators so unchanged files can return HTTP 304.
- Indian-number formatters are reused rather than repeatedly constructed during rendering.

## Measurements

Measured on Windows/headless Edge at 1366×768 with 218 stocks from the same cached 27 November session, two interleaved cold browser runs per view. Provider refreshes were held constant; market responses went through the real local HTTP servers. These are local observations, not production service-level guarantees.

| View | Before: longest task | After: longest task | Before: settled content | After: settled content |
| --- | ---: | ---: | ---: | ---: |
| Home picks | 429 ms | 57 ms | 640 ms | 818 ms |
| Terminal, introduction settled | 543 ms | 101 ms | 5,990 ms | 1,287 ms |
| Rankings | 548 ms | 72 ms | 610 ms | 770 ms |
| Liquidity | 429 ms | 100 ms | 616 ms | 802 ms |

Worker handoff can add some time before a complete list appears while removing much larger main-thread stalls. After those runs, Home gained an earlier real-market-context stage: a final check showed context at 694 ms and completed picks at 828 ms. The final terminal check showed flow at 852 ms and cards at 1,043 ms.

A separate final cold-load check counted resources across the main document and frame: Home transferred 14.24 MB before and 1.90 MB after; the terminal transferred 14.85 MB before and 2.16 MB after. The nine converted font files fell from 1,957,248 to 186,240 bytes (90.5%). The fixed market response compressed from 9,739,967 to 1,516,062 bytes (84.4%). Normal browser caching can change transfer totals further. Process-family CPU time and peak memory were not benchmarked; worker handoff changes responsiveness rather than proving a lower total CPU cost.

## Verification and limits

Checks cover desktop and phone navigation, theme changes, all 218 ranking rows, all 26 sector labels, six hero cards/connectors, stock popups, timeframe persistence, delayed responses, imports, replay updates and the worker fallback. The initial liquidity view drew eight profiles instead of all 218; scrolling drew the remaining visible profiles.

Reduced-motion preferences remove the graph skeleton shimmer and initial reveal. Loading feedback uses real pending state and reserves space to reduce layout shifts.

A fresh full-universe Yahoo scan is still bounded by provider response time, paced requests and rate limits. This work reduces frontend blocking and transport size; it does not turn Yahoo snapshots into guaranteed exchange-live ticks.

## Guidance used

Breaking work into cooperative tasks follows [web.dev’s long-task guidance](https://web.dev/articles/optimize-long-tasks). Deferring chart modules and offscreen content follows [web.dev’s loading guidance](https://web.dev/articles/efficiently-load-third-party-javascript). Motion controls follow [W3C’s reduced-motion technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39).
