# Quiet Current source provenance

Quiet Current extracts the dashboard vocabulary from [Argus at 2e4474511d492e55d9adb8f0afd3c50c4aa4292f](https://github.com/kr4t0n/argus/tree/2e4474511d492e55d9adb8f0afd3c50c4aa4292f). The marketing site's tinted green grounds and 350ms hover token are outside this adaptation. No logo, product names, page composition, screenshots or product copy are delivered.

## Fonts and modes

The source lockfile resolves Instrument Sans Variable 5.2.8, Onest Variable 5.2.11 and Fira Code Variable 5.2.7. All three package LICENSE files carry SIL Open Font License 1.1, with the Instrument Sans (2022), Onest (2021) and Fira Code (2014–2020) project copyright notices. Nodex embeds unmodified Latin WOFF2 files and those notices; the source imports additional subsets. Latin-only embedding is a Nodex delivery extension.

| Package                                      | File                                            | Weight range |
| -------------------------------------------- | ----------------------------------------------- | ------------ |
| `@fontsource-variable/instrument-sans@5.2.8` | `files/instrument-sans-latin-wght-normal.woff2` | 400–700      |
| `@fontsource-variable/onest@5.2.11`          | `files/onest-latin-wght-normal.woff2`           | 100–900      |
| `@fontsource-variable/fira-code@5.2.7`       | `files/fira-code-latin-wght-normal.woff2`       | 300–700      |

The dashboard supplies both palettes. Only color and ramp change in `modes.dark`. The source heatmap computes quartiles of nonzero readings, despite its older fixed-bucket comment; the delivered calendar instead takes explicit caller-owned thresholds. That API is a Nodex extension.

| Mode  | Active `ramp.steps`, low to high           | Separate zero |
| ----- | ------------------------------------------ | ------------- |
| Light | `#a7f3d0`, `#34d399`, `#10b981`, `#059669` | `#e5e5e5`     |
| Dark  | `#064e3b`, `#047857`, `#10b981`, `#6ee7b7` | `#262626`     |

All four active greens retain their source order. Relative luminance decreases 0.769 → 0.496 → 0.364 → 0.229 in light mode and increases 0.058 → 0.141 → 0.364 → 0.639 in dark mode. Separating zero from the active ramp is a Nodex extension; its light grey luminance, 0.784, is close to the first green.

## Adaptations

Small light-mode text uses source secondary grey: 7.35:1 on the page and 6.52:1 on the raised surface, compared with tertiary grey's 4.47:1 and 3.96:1. Fields use tertiary grey boundaries (3.96:1 light and 7.13:1 dark). The essential light data stroke uses source emerald `#047857` from the dark heatmap palette: 5.17:1 on the page, compared with the original line's 2.39:1. These are computed color-pair ratios, not a general accessibility certification.

Shared editable text is 16px rather than the source's 14px; axes are 12px rather than 10px. Source card shadows change geometry and contain multiple layers across modes; the shared surface adaptation is flat. Charts use Recharts, with monotone area interpolation, width-aware ticks, keyboard inspection and explicit unavailable readings. Calendar layout can scroll internally at narrow widths. Capacity values over 100% remain explicit, with no source-specific warning thresholds. Chart APIs, reusable composition and these accessibility adaptations are Nodex extensions, not a port of the source renderer.

## Complete semantic mapping

Source key (all Argus paths pinned to `2e4474511d492e55d9adb8f0afd3c50c4aa4292f`): **C** = [apps/web/src/index.css](https://github.com/kr4t0n/argus/blob/2e4474511d492e55d9adb8f0afd3c50c4aa4292f/apps/web/src/index.css); **T** = [apps/web/tailwind.config.ts](https://github.com/kr4t0n/argus/blob/2e4474511d492e55d9adb8f0afd3c50c4aa4292f/apps/web/tailwind.config.ts); **B** = [apps/web/src/components/ui/Button.tsx](https://github.com/kr4t0n/argus/blob/2e4474511d492e55d9adb8f0afd3c50c4aa4292f/apps/web/src/components/ui/Button.tsx); **H** = [apps/web/src/components/ActivityHeatmap.tsx](https://github.com/kr4t0n/argus/blob/2e4474511d492e55d9adb8f0afd3c50c4aa4292f/apps/web/src/components/ActivityHeatmap.tsx); **L** = [apps/web/src/components/ActivityLineChart.tsx](https://github.com/kr4t0n/argus/blob/2e4474511d492e55d9adb8f0afd3c50c4aa4292f/apps/web/src/components/ActivityLineChart.tsx); **U** = [apps/web/src/pages/UserPanel.tsx](https://github.com/kr4t0n/argus/blob/2e4474511d492e55d9adb8f0afd3c50c4aa4292f/apps/web/src/pages/UserPanel.tsx). **D** = directly retained value and purpose; **E** = Nodex extension, including assigning an existing value to a new semantic role. A source-inspired extension is not an Argus token.

**Paint** — `N(x)` below means the literal `hsl(0 0% x%)`, not an alias to another variable. Every color role receives a literal so descendant overrides work.

| Nodex `color.*` role                 | Light     | Dark      | Source and treatment                                                     |
| ------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| `bg, paper`                          | `N(97.3)` | `N(4)`    | D: C19/C43, surface-0                                                    |
| `ink, dark`                          | `N(9)`    | `N(96)`   | C24/C48, fg-primary; D for ink, E for inverse-ground dark                |
| `muted`                              | `N(32.2)` | `N(83)`   | D: C25/C49, fg-secondary                                                 |
| `faint`                              | `N(32.2)` | `N(64)`   | E: C25/C50; stronger light caption mapping                               |
| `grid, border`                       | `N(91)`   | `N(12)`   | D: C22/C46, border; structural rules only                                |
| `surfaceFill`                        | `N(92)`   | `N(9)`    | D: C20/C44 and C151–152, surface-1                                       |
| `fieldFill`                          | `N(92)`   | `N(9)`    | E: C20/C44; solid shared-field adaptation of source surface-1/60 in U703 |
| `fieldBorder`                        | `N(45.1)` | `N(64)`   | E: C26/C50; readable boundary rather than source border-strong           |
| `actionFill, actionBorder`           | `N(9)`    | `N(96)`   | C28/C53; D fill, E border sharing same source value                      |
| `actionText`                         | `N(100)`  | `N(9)`    | D: C30/C55, primary-fg                                                   |
| `actionHoverFill, actionHoverBorder` | `N(0)`    | `N(100)`  | C29/C54; D hover fill, E border                                          |
| `selectionFill`                      | `N(80)`   | `N(25)`   | E: C31/C56, text-selection paint extended to shared checked controls     |
| `selectionText`                      | `N(9)`    | `N(98)`   | E: C32/C57, text-selection lettering extended to ticks/thumbs            |
| `badgeFill`                          | `N(87)`   | `N(15)`   | E: C21/C45, surface-2                                                    |
| `badgeText`                          | `N(9)`    | `N(96)`   | E: C24/C48, fg-primary                                                   |
| `onDarkMuted`                        | `N(83)`   | `N(32.2)` | E: C49/C25, opposite-mode readable secondary                             |
| `onDarkFaint`                        | `N(64)`   | `N(32.2)` | E: C50/C25, opposite-mode readable supporting text                       |
| `valueFill, dataLine`                | `#047857` | `#34d399` | E: H383/L336; essential-value and line contrast mapping                  |
| `valueQuietFill`                     | `N(45.1)` | `N(64)`   | E: C26/C50, supporting non-text value paint                              |
| `dataAccent`                         | `#10b981` | `#34d399` | D: L335–336, original line/area hue retained for soft area fill          |
| `plotGrid`                           | `#e5e5e5` | `#262626` | D: L335–336, separate from structural grid                               |
| `plotTrack`                          | `N(87)`   | `N(15)`   | E: C21/C45, source track use U1167                                       |
| `heatZero`                           | `#e5e5e5` | `#262626` | D: H373/H381, measured zero                                              |
| `heatLow`                            | `#a7f3d0` | `#064e3b` | D: H374/H382, lowest active bucket                                       |
| `heatMiddle`                         | `#34d399` | `#047857` | D: H375/H383, second active bucket                                       |
| `heatStrong`                         | `#10b981` | `#10b981` | D: H376/H384, third active bucket                                        |
| `heatHigh`                           | `#059669` | `#6ee7b7` | D: H377/H385, highest active bucket                                      |
| `seriesA`                            | `#fb923c` | `#fb923c` | E: T48, product-specific orange becomes a neutral category identity      |
| `seriesB`                            | `#10b981` | `#10b981` | E: T49, product-specific green becomes a neutral category identity       |
| `seriesC`                            | `#38bdf8` | `#38bdf8` | E: T50, product-specific blue becomes a neutral category identity        |
| `seriesD`                            | `#a3a3a3` | `#a3a3a3` | E: T51, product-specific grey becomes a neutral category identity        |

The four generic series colors are available categorical paint, not the sequential ramp and not text colors. The starter charts use emerald with labels, rather than inventing a category-heavy example. `--fg-muted`, `--border-strong` and `--flash-ring` remain documented source facts; they are not assigned to a shared text/field/focus role merely to preserve every source variable. Source status colors likewise do not become implicit health thresholds. Unused Mono Editorial chart-specific grey roles are not part of this language.

**Type** — every row names a `type.*` object and every leaf. These assignments are **E** unless expressly identified below. Source facts: C123–136 supplies 16/600 display, 14/500 title, 14/400 body with 1.625 leading, 12/400 metadata, 11/600 sentence-case section labels; tracking-tight is −0.025em. U330 supplies 30/600 Onest; U1060 supplies 24/600 Onest; B7 supplies 14/500 action text. Extra sizes/leading, shared-role assignments, 16px editable values and 12px chart axes are E. The latter two are deliberate mobile/readability adaptations from source 14px fields and 10px axes (U703, L146/H141).

| Nodex object      | Values                                                                                                                                                                                                                                                                                                                   | Source / treatment                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| `type.plotValue`  | `{"size":"14px","weight":500}`                                                                                                                                                                                                                                                                                           | E; source scale C123–136, no dedicated source token               |
| `type.pageTitle`  | `{"size":"16px","weight":600,"tracking":"-0.025em","stretch":"100%"}`                                                                                                                                                                                                                                                    | C123–125; E shared heading mapping                                |
| `type.cardTitle`  | `{"size":"14px","weight":500,"tracking":"-0.025em","stretch":"100%"}`                                                                                                                                                                                                                                                    | C126–128; E shared heading mapping                                |
| `type.subtitle`   | `{"size":"12px","weight":400,"color":"muted","lineHeight":1.5}`                                                                                                                                                                                                                                                          | E; source scale C123–136, no dedicated source token               |
| `type.note`       | `{"size":"12px","lineHeight":1.5}`                                                                                                                                                                                                                                                                                       | E; source scale C123–136, no dedicated source token               |
| `type.legend`     | `{"size":"12px","weight":400,"tracking":"0em"}`                                                                                                                                                                                                                                                                          | E; source scale C123–136, no dedicated source token               |
| `type.caption`    | `{"size":"12px","weight":400,"tracking":"0em"}`                                                                                                                                                                                                                                                                          | C132–134; E shared caption mapping                                |
| `type.axis`       | `{"size":"12px","weight":400}`                                                                                                                                                                                                                                                                                           | E; source scale C123–136, no dedicated source token               |
| `type.action`     | `{"size":"14px","weight":500,"tracking":"-0.025em","lineHeight":1.428571}`                                                                                                                                                                                                                                               | B7; D size/weight/tracking, E explicit line height                |
| `type.control`    | `{"size":"16px","lineHeight":1.5,"multilineLineHeight":1.625}`                                                                                                                                                                                                                                                           | E; source scale C123–136, no dedicated source token               |
| `type.label`      | `{"size":"11px","weight":600,"tracking":"0em"}`                                                                                                                                                                                                                                                                          | E; source scale C123–136, no dedicated source token               |
| `type.body`       | `{"size":"14px","lineHeight":1.625,"descriptionSize":"14px","summarySize":"14px","supportingSize":"12px","noteSize":"12px","detailSize":"12px","taglineSize":"14px"}`                                                                                                                                                    | C129–130; D base size/leading, E extra body roles                 |
| `type.help`       | `{"size":"12px","lineHeight":1.5}`                                                                                                                                                                                                                                                                                       | E; source scale C123–136, no dedicated source token               |
| `type.badge`      | `{"lineHeight":1.5}`                                                                                                                                                                                                                                                                                                     | E; source scale C123–136, no dedicated source token               |
| `type.disclosure` | `{"size":"14px","weight":500,"lineHeight":1.5,"bodyLineHeight":1.625}`                                                                                                                                                                                                                                                   | E; source scale C123–136, no dedicated source token               |
| `type.emptyTitle` | `{"size":"16px"}`                                                                                                                                                                                                                                                                                                        | E; source scale C123–136, no dedicated source token               |
| `type.avatar`     | `{"size":"12px","smallSize":"11px","largeSize":"16px","countSize":"11px","tracking":"0em"}`                                                                                                                                                                                                                              | E; source scale C123–136, no dedicated source token               |
| `type.code`       | `{"inlineSize":"0.857143em","keySize":"0.857143em","keyLineHeight":1.5,"blockSize":"12px","blockLineHeight":1.625,"commandSize":"12px","commandLineHeight":1.5}`                                                                                                                                                         | E; source scale C123–136, no dedicated source token               |
| `type.prose`      | `{"size":"14px","lineHeight":1.7,"titleSize":"30px","titleWeight":600,"headingTracking":"-0.025em","sectionSize":"16px","sectionTracking":"0em","subheadingSize":"14px","minorHeadingSize":"14px","narrowSize":"14px","narrowLineHeight":1.7,"sectionTransform":"none","headingLineHeight":1.3,"headingStretch":"100%"}` | C182–193, U330; E shared prose scale                              |
| `type.stat`       | `{"size":"24px","smallSize":"16px","largeSize":"30px","tracking":"-0.025em","smallTracking":"-0.025em","largeTracking":"-0.025em","lineHeight":1.333333,"unitSize":"0.55em","deltaSize":"12px"}`                                                                                                                         | U1060; D standard size/tracking, E shared typography and variants |
| `type.status`     | `{"size":"12px","lineHeight":1.5}`                                                                                                                                                                                                                                                                                       | E; source scale C123–136, no dedicated source token               |
| `type.tooltip`    | `{"size":"12px","weight":400,"lineHeight":1.333333,"tracking":"0em"}`                                                                                                                                                                                                                                                    | H222–232 / L233–243; E shared tooltip mapping                     |
| `type.choice`     | `{"size":"14px","lineHeight":1.5,"weight":400}`                                                                                                                                                                                                                                                                          | E; source scale C123–136, no dedicated source token               |
| `type.uiLabel`    | `{"size":"11px","weight":600,"tracking":"0em","transform":"none"}`                                                                                                                                                                                                                                                       | C135–136; D size/weight/tracking/case                             |
| `type.meterLabel` | `{"size":"12px","weight":400,"tracking":"0em","transform":"none"}`                                                                                                                                                                                                                                                       | E; source scale C123–136, no dedicated source token               |

`font.weight.medium=500`, `semibold=600`, `bold=700`; the first two follow C123–128, bold follows C195. `font.weights=[400,500,600,700]` is E descriptive metadata. All families use independent literal stacks: Instrument Sans Variable + `ui-sans-serif, system-ui, sans-serif`; Onest Variable + the same sans fallbacks; Fira Code Variable + `ui-monospace, monospace` (T12–24). `font.heading=Onest` generalizes the source display face to Nodex headings: E. `font.sans`/`font.ui` use Instrument Sans; `font.mono` uses Fira Code. Shared statistics use Instrument Sans and the shared bold role (700), an E adaptation of the source’s 24px Onest/600 display. Face pins, files, ranges and licenses are listed above.

**Spacing** — all are **E** shared roles: Argus has utilities, not a spacing-token namespace. Source references below identify a utility exemplar; “shared contract” means no Argus equivalent was found, so the listed value deliberately completes Nodex’s primitive contract. These complete the shared contract; they do not reproduce the source page composition.

| Nodex `space.*` role       | Value              | Source / treatment                             |
| -------------------------- | ------------------ | ---------------------------------------------- |
| `cardPadding`              | `24px`             | E: shared contract; no source token            |
| `gridGap`                  | `24px`             | E: shared contract; no source token            |
| `pagePadding`              | `40px`             | E: U89, px-10                                  |
| `fieldGap`                 | `6px`              | E: shared contract; no source token            |
| `controlPadding`           | `8px 12px`         | E: shared contract; no source token            |
| `textareaPadding`          | `10px 16px`        | E: U703, px-4/py-2.5                           |
| `actionPadding`            | `8px 16px`         | E: B21, h-9/px-4; height-to-padding adaptation |
| `actionGap`                | `6px`              | E: B7, gap-1.5                                 |
| `quietActionPaddingInline` | `0.5em`            | E: shared contract; no source token            |
| `compactActionPadding`     | `6px 12px`         | E: B20, h-8/px-3; padding adaptation           |
| `choiceGap`                | `0.65em`           | E: shared contract; no source token            |
| `choiceGroupGap`           | `0.7em`            | E: shared contract; no source token            |
| `choiceRowGap`             | `1.1em`            | E: shared contract; no source token            |
| `choiceSpreadGap`          | `1.5em`            | E: shared contract; no source token            |
| `labelValueGap`            | `1em`              | E: shared contract; no source token            |
| `badgePadding`             | `2px 8px`          | E: shared contract; no source token            |
| `badgeGap`                 | `0.4em`            | E: shared contract; no source token            |
| `cardBodyGap`              | `16px`             | E: shared contract; no source token            |
| `captionGap`               | `12px`             | E: shared contract; no source token            |
| `subtitleGap`              | `3px`              | E: shared contract; no source token            |
| `alertPadding`             | `12px 0 12px 14px` | E: shared contract; no source token            |
| `alertGap`                 | `0.35em`           | E: shared contract; no source token            |
| `avatarOverlap`            | `8px`              | E: shared contract; no source token            |
| `inlineCodePadding`        | `0.15em 0.4em`     | E: shared contract; no source token            |
| `keyPadding`               | `0.1em 0.4em`      | E: shared contract; no source token            |
| `codeBlockPadding`         | `12px 16px`        | E: C204, px-4/py-3                             |
| `commandPadding`           | `0.55em 0.9em`     | E: shared contract; no source token            |
| `commandGap`               | `0.8em`            | E: shared contract; no source token            |
| `disclosurePadding`        | `12px 0`           | E: shared contract; no source token            |
| `disclosureGap`            | `0.8em`            | E: shared contract; no source token            |
| `disclosureBodyPadding`    | `0 0 16px`         | E: shared contract; no source token            |
| `dialogBodyPadding`        | `24px`             | E: shared contract; no source token            |
| `dialogActionsPadding`     | `16px 24px`        | E: shared contract; no source token            |
| `dialogGap`                | `8px`              | E: shared contract; no source token            |
| `emptyPadding`             | `30px 28px`        | E: shared contract; no source token            |
| `emptyCenteredPadding`     | `52px 28px`        | E: shared contract; no source token            |
| `emptyQuietPadding`        | `20px 0`           | E: shared contract; no source token            |
| `emptyGap`                 | `10px`             | E: shared contract; no source token            |
| `emptyActionGap`           | `4px`              | E: shared contract; no source token            |
| `linkUnderlineOffset`      | `0.22em`           | E: shared contract; no source token            |
| `linkIconGap`              | `0.35em`           | E: shared contract; no source token            |
| `proseFlowGap`             | `0.9em`            | E: shared contract; no source token            |
| `proseSectionGap`          | `2em`              | E: shared contract; no source token            |
| `proseSubheadingGap`       | `1.6em`            | E: shared contract; no source token            |
| `proseMinorHeadingGap`     | `1.4em`            | E: shared contract; no source token            |
| `proseIndent`              | `1.1em`            | E: shared contract; no source token            |
| `proseListGap`             | `0.35em`           | E: shared contract; no source token            |
| `proseRuleGap`             | `1.8em`            | E: shared contract; no source token            |
| `proseTablePadding`        | `6px 12px`         | E: C238, px-3/py-1.5                           |
| `ruleInlineGap`            | `0.9em`            | E: shared contract; no source token            |
| `ruleInset`                | `1.2em`            | E: shared contract; no source token            |
| `selectIndicatorPadding`   | `2.2em`            | E: shared contract; no source token            |
| `selectGap`                | `0.7em`            | E: shared contract; no source token            |
| `pickerPadding`            | `6px`              | E: shared contract; no source token            |
| `pickerOffset`             | `6px`              | E: shared contract; no source token            |
| `optionPadding`            | `8px 12px`         | E: shared contract; no source token            |
| `sliderFieldGap`           | `5px`              | E: shared contract; no source token            |
| `sliderTickGap`            | `2px`              | E: shared contract; no source token            |
| `statGap`                  | `6px`              | E: U1060, mt-1.5                               |
| `statUnitGap`              | `0.15em`           | E: shared contract; no source token            |
| `statDeltaGap`             | `0.35em`           | E: shared contract; no source token            |
| `statGroupGap`             | `48px`             | E: U1054, gap-x-12                             |
| `statStackPadding`         | `14px 0`           | E: shared contract; no source token            |
| `statusGap`                | `0.55em`           | E: shared contract; no source token            |
| `statusBlockPadding`       | `26px 0`           | E: shared contract; no source token            |
| `tableHeadPadding`         | `8px 14px 8px 0`   | E: shared contract; no source token            |
| `tableCellPadding`         | `9px 14px 9px 0`   | E: shared contract; no source token            |
| `tooltipPadding`           | `4px 8px`          | E: L233, px-2/py-1                             |
| `tooltipOffset`            | `8px`              | E: L234, top minus 8                           |

`stroke.scale=["1px","1.5px","2px"]` is E catalogue metadata collecting the three declared stroke roles; it introduces no additional line weight.

**Geometry, motion and disabled treatments**

| Nodex role(s)                                                                                | Values                                                                                                                                                                                                        | Source / treatment                                                                                                                                       |
| -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `stroke.hairline`, `mark`, `emphasis`, `lineMax`                                             | `1px`, `1.5px`, `2px`, `2px`                                                                                                                                                                                  | L138/L173 for grid/line widths; E for shared stroke roles and 2px maximum                                                                                |
| `radius.card`                                                                                | `8px`                                                                                                                                                                                                         | E: C152 rounded-lg mapped to shared card/dialog surface                                                                                                  |
| `radius.pill`, `code`, `tooltip`, `avatar`                                                   | `6px` each                                                                                                                                                                                                    | E: B7 / L233 rounded-md; shared controls stay compact rather than literally pill-shaped                                                                  |
| `radius.checkbox`, `focus`                                                                   | `2px` each                                                                                                                                                                                                    | E: shared contract; no source token                                                                                                                      |
| `radius.heatCell`, `heatCellLarge`, `rankCell`                                               | `2px` each                                                                                                                                                                                                    | H158/H174 radius 2; D for calendar cells, E for other shared marks                                                                                       |
| `radius.bar`                                                                                 | `999px`                                                                                                                                                                                                       | E: U1167 rounded-full, exported as an explicit cap radius                                                                                                |
| `space.heatGap`                                                                              | `2px`                                                                                                                                                                                                         | D: H56 default gap                                                                                                                                       |
| `chart.areaOpacity`, `chart.areaEndOpacity`                                                  | `0.22`, `0`                                                                                                                                                                                                   | D: L122–123; new semantic role names are E                                                                                                               |
| `motion.control`, `toggle`, `mark`, `surface`, `disclosure`, `progress`, `tooltip`, `action` | each `{duration:"150ms",easing:"cubic-bezier(0.4,0,0.2,1)"}`                                                                                                                                                  | E shared-role mapping of dashboard transition-colors/transition-all (B7, U265, U1169), resolved by pinned Tailwind 3.4.19; not the marketing 350ms token |
| `motion.press`                                                                               | `{duration:"150ms",easing:"cubic-bezier(0.4,0,0.2,1)",x:"0px",y:"0px"}`                                                                                                                                       | E: feedback without source-absent press travel                                                                                                           |
| `motion.draw`, `pop`, `fade`                                                                 | each `{duration:"0ms",easing:"linear"}`                                                                                                                                                                       | E: explicitly preserve static chart entry; source charts have no entrance animation                                                                      |
| `motion.revealThreshold`                                                                     | `0.3`                                                                                                                                                                                                         | E: inert shared metadata with entrances disabled                                                                                                         |
| `shadow.action`, `actionPressed`, `control`, `badge`, `surface`, `popover`                   | `0px 0px 0px` each                                                                                                                                                                                            | E: flat shared treatment; deliberately omits source C152 multi-layer/mode-specific card shadows                                                          |
| `texture`                                                                                    | `{"outlineOpacity":0,"outlineInset":"1px 2px 2px 1px","outlineRadius":"7px 4px 8px 3px / 3px 8px 4px 7px","hatchOpacity":0,"hatchSize":"24px","hatchGap":"5px","hatchAngle":"-41deg"}`                        | E: disabled shared contract values; no source texture, clipped action or sweep is claimed                                                                |
| `shape`                                                                                      | `{"actionClip":"none","actionCompactClip":"none","actionSweepOpacity":0,"actionSweepAngle":"105deg","actionSweepStart":"50%","actionSweepEnd":"50.35%","actionSweepSize":"240% 100%","actionPaintOpacity":0}` | E: disabled shared contract values; no source texture, clipped action or sweep is claimed                                                                |

`texture.outlineOpacity=0`, `hatchOpacity=0`, `shape.actionPaintOpacity=0`, `actionSweepOpacity=0` and `actionClip=none` ensure those retained shared fields produce no decorative treatment. Ordinary native controls retain their semantics and target geometry. `shape` and `texture` nonzero size/angle values above are inert contract completion, not extracted design decisions.
