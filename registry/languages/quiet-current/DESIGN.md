# Quiet Current

Neutral working surfaces, compact proportional typography and emerald data.
Light and dark modes preserve the same construction and reading hierarchy.
This language supports complete interfaces, including navigation, forms, prose
and measurement. `tokens.json` is the visual authority.

## Atmosphere

Keep the working surface quiet and the content precise. Achromatic grounds,
short labels and restrained rounded corners establish a familiar product
interface. Align values with the things they describe. Use whitespace to group
related information before introducing another container.

Reserve emerald for measured data. The primary action uses near-black in light
mode and near-white in dark mode; it does not compete with data for the accent.
Surfaces are flat, with no ambient glow, texture or decorative motion.

## Paint and modes

| Roles                                                         | Purpose                                                                          |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `bg`, `paper`                                                 | Neutral page and plain surface, pale in light mode and near-black in dark        |
| `surfaceFill`, `fieldFill`                                    | A restrained raised layer and editable field                                     |
| `ink`, `muted`, `faint`                                       | Primary, supporting and minor text; minor text remains readable                  |
| `border`, `grid`                                              | Quiet structural separation, independent of editable boundaries                  |
| `fieldBorder`                                                 | Visible field edges on the field's own ground                                    |
| `actionFill`, `actionText`, `actionBorder`, `actionHover*`    | Inverted primary action and its feedback                                         |
| `selectionFill`, `selectionText`                              | Neutral selected fill with a contrasting tick or thumb                           |
| `badgeFill`, `badgeText`                                      | Neutral label surface and lettering                                              |
| `valueFill`, `dataLine`                                       | Strong emerald for essential marks, darker in light mode                         |
| `dataAccent`                                                  | Softer emerald for translucent supporting area paint                             |
| `plotGrid`, `plotTrack`                                       | Measurement guides and unfilled capacity                                         |
| `heatZero`, `heatLow`, `heatMiddle`, `heatStrong`, `heatHigh` | Measured zero followed by four active intensity levels                           |
| `seriesA`–`seriesD`                                           | Orange, green, blue and grey categorical identities, never a rank scale          |
| `onDarkMuted`, `onDarkFaint`                                  | Supporting text on an inverted surface, using the opposite contrast relationship |

The active intensity ramp gets darker as values increase in light mode and
brighter in dark mode. Grey means measured zero and sits outside that ramp.
Unavailable information needs a distinct mark and accessible reading. A missing
value must never become a zero. Keep quantitative thresholds stable across
views being compared.

Color is not sufficient for an exact reading. Supply labels, values and keyboard
inspection, and outline faint filled marks when their boundary carries meaning.
The small-text roles use stronger source greys; decorative rules are unsuitable
for editable boundaries. Category paints are not text colors or implicit health
states. Reference semantic variables directly so local overrides remain local.

## Typography

Instrument Sans supplies body copy, navigation, controls and short labels.
Onest supplies headings and display hierarchy. Fira Code is reserved for code,
identifiers and compact numerical readings. Keep the heading, UI and reading
stacks independent even when two roles use the same face.

Use 14px body text with relaxed leading, 16px semibold page titles and 14px
medium panel titles. Metadata is 12px; short section labels are 11px semibold,
in sentence case. Editable values are 16px and plot axes are 12px. Display
figures use 24px, with 16px and 30px variants for subordinate and prominent
readings. Tighten heading tracking gently; keep ordinary labels untracked.

Choose a role by its purpose. Long names wrap rather than replacing useful
content with ellipses. Keep full numerical readings available even when a plot
axis abbreviates their units. Avoid using tiny type to make a crowded layout fit.

## Spacing and geometry

Use 24px surface padding and group gaps; page padding is 40px where the available
width permits it. On narrow screens, reflow groups and keep dense content inside
its own scroll region. A chart's minimum readable width is not a page minimum.

Surfaces have 8px corners, ordinary controls 6px, and small data cells 2px.
Keep circular encodings circular. Structural rules are 1px; ordinary data lines
are 1.5px with at most 2px emphasis. Rounded capacity tracks remain slim.
The shared surface treatment is flat in both modes.

## Interaction and motion

Native semantics carry form state, keyboard activation, focus and dismissal.
Use visible ink focus outlines without clipping the hit area. Supporting
readings remain available on focus as well as hover. Mode changes repaint the
same mounted interface, preserving focus, entered values and inspection state.

Controls use separate 150ms interaction roles with a measured ease. Presses
change paint without moving the control. Charts have no entrance animation;
the resting view is complete immediately. Reduced motion removes transitional
movement while retaining the current values and focus. Do not add ambient loops
or replay a chart merely because its palette changed.

## Anti-patterns

- Tinted page grounds, glowing accents or decorative gradients behind text.
- Emerald primary actions that compete with measurement color.
- Faint structural borders used for small text or editable boundaries.
- Product-specific meanings assigned to categorical colors.
- Treating grey zero cells as missing data, or recomputing thresholds per view.
- Oversized pills, stacked shadows, clipped focus or moving press geometry.
- Tiny axes, overlapping dates or prose that widens the page on a phone.
