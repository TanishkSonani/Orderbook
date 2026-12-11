# Frontend design and refinement

Orderblock is an operational market terminal. Refinement follows the existing product; it does not introduce a replacement visual identity.

## Existing principles

- Keep market information prominent: full-universe breadth, ranked stocks, structural zones and session provenance.
- Preserve the compact trading density. The terminal's connected paths, bullish/bearish cards, glow effects and small chart annotations are intentional market visualizations, not generic page decoration.
- Use the current semantic palette: green and red for market direction, purple for workspace actions and focus, amber for attention. Light and dark surfaces use the existing CSS variables.
- Keep Inter Tight for interface text, Barlow Condensed for stock symbols and JetBrains Mono for financial figures. No new font, icon library or runtime dependency is needed.
- Reuse existing buttons, text buttons, form grids, dialogs, source SVG icons and page skeletons. Group settings and reports by task; do not wrap each control in another card.
- Preserve navigation, account roles, keyboard/touch flows, scanner calculations and data ownership. CSS refinement must not pause live charts or replace their controllers.

## December 2026 refinement

| Priority | Verified finding | Targeted correction |
| --- | --- | --- |
| High | Mobile journal filters squeezed date inputs into nearly icon-only controls. | Visible Period/From/To/Side/Search labels and a three-row mobile grid; unchanged field IDs and filter handlers. |
| High | White labels on the existing dark-theme purple action did not provide enough contrast for small text. | Use the existing dark foreground token on dark-theme primary buttons; retain the light-theme white label and existing purple palette. |
| Medium | Settings fields, provider disclosures and secondary actions varied in size and spacing. | Consistent field sizing, label rhythm, bounded narrow-screen layout and larger action targets; shared primitives retain ownership. |
| Medium | An empty feedback list rendered only a heading. | Explain where submitted reports and their status appear; populated reports, requests and role enforcement stay unchanged. |
| Low | Login repeated decorative arrow/tagline elements and pill borders already communicated by the headline and feature text. | Remove redundant decoration, keep the actual feature text and phone illustration, reduce card radius and reuse existing SVG theme icons. |
| Low | Some secondary text and inline controls were unnecessarily small. | Improve helper readability and action hit areas without enlarging stock-chart annotation geometry. |

Primary controls have targeted hover, focus, active and disabled feedback. Hover styling excludes disabled controls. Existing loading skeletons, reduced-motion handling, empty-state actions and chart themes remain in place.

## Verification and limits

Review uses an isolated server and account with genuine retained market candles. Production accounts, broker tokens and personal journals are excluded. Screenshots are inspected in light/dark themes at desktop and phone sizes; responsive controls are checked at 320, 360, 390, 768, 1024 and 1440 CSS pixels, plus short landscape. Tests cover journal filtering/saving, settings persistence, feedback submission, password reveal/error recovery, display-menu dismissal, keyboard focus and landscape tools. Primary-button contrast is measured from computed foreground/background colours.

The Impeccable detector is evidence, not an instruction to remove the incumbent brand. Its font, terminal glow, chart-gradient and skeleton-sheen flags require context: the current fonts are explicitly preserved, data visualization effects carry market meaning, and loading sheens indicate pending content. No claim of full WCAG conformance follows from this targeted pass. Edge emulation does not replace physical-device or screen-reader testing.

## Audit assessment

Scope-limited engineering assessment; scores are review guidance rather than certification. Performance was inspected for newly introduced work, not benchmarked.

| Dimension | Before / 4 | After / 4 | Evidence or remaining limit |
| --- | --- | --- | --- |
| Accessibility | 2 | 3 | Primary actions now measure 6.77:1 dark / 5.54:1 light. Labels, keyboard focus, error recovery and target sizes checked. Full screen-reader review remains unverified. |
| Performance | 3 | 3 | No added dependencies, requests, chart work or animation loops. Existing lazy-loader and terminal regressions pass. No new speed claim. |
| Theming | 3 | 4 | Shared tokens retained; primary-action contrast corrected. Actual preview pixels checked through light/dark/light switches. |
| Responsive | 2 | 3 | Journal dates remain readable at six widths, with no page overflow; landscape controls verified. Physical Safari/Android testing remains outstanding. |
| Implementation integrity | 3 | 4 | Shared primitives refined in place; redundant login decoration removed; established typography and market visualization retained. |
| **Total** | **13/20** | **17/20** | Targeted refinement; no wholesale redesign. |

No blocking issue was observed in the exercised paths. The two high-priority findings were mobile journal usability and dark-theme primary-label contrast. Medium-priority findings covered form/action consistency and the empty feedback list; remaining changes were visual polish.

## Mobile sign-in comparison

Same brand, content and sign-in flow. The sample phone remains farther down the page. The local review environment intentionally has no Google OAuth secret, so the disabled Google state is visible in both captures.

| Before | Refined |
| --- | --- |
| ![Previous mobile sign-in](screenshots/refinement-login-before.png) | ![Refined mobile sign-in](screenshots/refinement-login-after.png) |
