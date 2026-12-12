---
name: Kinmetrix Experience
description: Landscape clinic-iPad station UI, Geist hairline-box visual system
colors:
  background: "oklch(1 0 0)"
  foreground: "oklch(0.145 0 0)"
  card: "oklch(1 0 0)"
  card-foreground: "oklch(0.145 0 0)"
  popover: "oklch(1 0 0)"
  popover-foreground: "oklch(0.145 0 0)"
  primary: "oklch(0.205 0 0)"
  primary-foreground: "oklch(0.985 0 0)"
  secondary: "oklch(0.97 0 0)"
  secondary-foreground: "oklch(0.205 0 0)"
  muted: "oklch(0.97 0 0)"
  muted-foreground: "oklch(0.556 0 0)"
  accent: "oklch(0.97 0 0)"
  accent-foreground: "oklch(0.205 0 0)"
  destructive: "oklch(0.577 0.245 27.325)"
  border: "oklch(0.922 0 0)"
  input: "oklch(0.922 0 0)"
  ring: "oklch(0.708 0 0)"
  sidebar: "oklch(0.985 0 0)"
  sidebar-foreground: "oklch(0.145 0 0)"
  sidebar-primary: "oklch(0.205 0 0)"
  sidebar-primary-foreground: "oklch(0.985 0 0)"
  sidebar-accent: "oklch(0.97 0 0)"
  sidebar-accent-foreground: "oklch(0.205 0 0)"
  sidebar-border: "oklch(0.922 0 0)"
  sidebar-ring: "oklch(0.708 0 0)"
  chart-1: "oklch(0.646 0.222 41.116)"
  chart-2: "oklch(0.6 0.118 184.704)"
  chart-3: "oklch(0.398 0.07 227.392)"
  chart-4: "oklch(0.828 0.189 84.429)"
  chart-5: "oklch(0.769 0.188 70.08)"
  status-online: "oklch(0.63 0.14 155)"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  sm: "0"
  md: "0"
  lg: "0"
  xl: "0"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "8px"
    padding: "8px 16px"
    height: "44px"
    typography: "{typography.body}"
  button-primary-press:
    backgroundColor: "oklch(0.205 0 0 / 90%)"
    textColor: "{colors.primary-foreground}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "8px"
    padding: "8px 16px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "8px"
    padding: "8px 16px"
    height: "44px"
  button-pane-control:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "8px"
    padding: "0 16px"
    height: "44px"
    typography: "{typography.body}"
  board:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "0"
    padding: "0"
  kpi-tile:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "0"
    padding: "16px"
  value-row:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "0"
    padding: "12px 16px"
    height: "44px"
  segment:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "0"
    padding: "0 16px"
    height: "44px"
---

# Design System: Kinmetrix Experience

## Overview

**Creative North Star: "The Clinic Console"**

This is a shared landscape iPad station. The look is Geist / Vercel-style hairline boxes, not shadcn Cards and not iOS Settings. Type is Geist. Surfaces are one **board**: an outer 1px `--border`, 0 radius, flat fill, no lift. Cells, charts, lists, and filters share interior 1px edges (no gutter). Actions are near-black filled buttons, outline buttons, and ghost buttons. Floating choices are popovers and sheets. Pulse is the reference screen; other screens follow it.

The kit is closed: new screens compose these parts and do not invent a ninth control.

The incumbent Apple-like chrome is an anti-reference. Do not use San Francisco as the intended face, blue Back tints, inset grouped lists, gray pill fills, native `<select>`. Do not wrap a pane in a Card, do not use `xl` radius or squircle clip on boards, and do not use a muted-track ToggleGroup. Pulse radials, mode-picker renders, and live session canvases stay custom **inside** the board.

**Key Characteristics:**

- Neutral token names (`background` / `foreground` / `primary` / `muted` / `border`)
- Hairline boards of shared boxes, not floating Cards and not grouped iOS lists
- 4px spacing grid; common **inner** padding is 8 / 12 / 16. Shared-edge regions use gap **0**
- One filled primary button per obvious action; everything else is outline or ghost
- Touch targets stay at least 44px on the iPad canvas (1180×820)
- Shared landscape **tablet** (no mouse). Rest, press (`:active`), and selected. No hover
- Selected in a board: font-weight 600 plus an inset bottom edge. Not `--accent` fill

## Colors

Semantic pairs. Light values live on `:root`. Dark values override the same names under `.dark`. Frontmatter lists light. Do not introduce a second palette.

`--card` is a leftover token name. Use it only as an alias of the page fill if a sheet already references it. Do not treat it as a Card component.

### Primary

- **Console ink** (`oklch(0.205 0 0)`): filled default Button, selected chrome, strong icons. Pair with **on-ink** (`oklch(0.985 0 0)`).

### Neutral

- **Page** (`oklch(1 0 0)`): app background and board fill.
- **Ink** (`oklch(0.145 0 0)`): default text.
- **Wash** (`oklch(0.97 0 0)`): `--muted` / `--secondary` only. Not a selected fill, not a period fill, not a ToggleGroup track.
- **Quiet text** (`oklch(0.556 0 0)`): descriptions, placeholders, helper text, values on rows.
- **Line** (`oklch(0.922 0 0)`): board borders, input borders, shared cell edges.
- **Ring** (`oklch(0.708 0 0)`): focus rings.

### Secondary

- **Destructive** (`oklch(0.577 0.245 27.325)`): delete, discard, invalid.
- **Online** (`oklch(0.63 0.14 155)`): Device / Settings status dot only. Not a brand fill.

### Tertiary

- **Plots** `--plot` / `--plot-fill`: data marks (radar fill, stroke, and dots; default plot strokes; KPI mini-charts with no up/down delta). These alias `--foreground`. `chart-1` … `chart-5` are unused leftovers, not plot marks.
- **Analysis types** (`--km-assessment-*`, `--km-session-*`, `--km-program-*`): match KinmetrixApp `ANALYSIS_THEME_TOKEN` — cyan, aquamarine, grape. Use on template library cells and analysis chrome only. Settings hub cells and icons are neutral; colour there is reserved for device status.

Dark mode uses the `.dark` scaffold: page `oklch(0.145 0 0)`, primary `oklch(0.922 0 0)`, borders `oklch(1 0 0 / 10%)`.

### Named Rules

**The Closed Token Rule.** New CSS uses these names (`--background`, `--primary`, `--border`, …). Do not add `--page`, `--ink`, `--soft`, `--signal`, or a one-off hex.

**The Accent Is Not Selected Rule.** `--accent` is not a selected fill, not a hover color, and not a period chip. This station is a tablet. Selected chrome is the inset bottom edge.

**The Selected Edge.** `box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--foreground) 55%, var(--background))` plus weight 600. Use it on KPI cells, period segments, filter chips, and the rail. Transparent fill.

## Typography

**Display Font:** Geist (with `ui-sans-serif`, `system-ui`)
**Body Font:** Geist (same stack)
**Label/Mono Font:** Geist Mono for tabular metrics only

**Character:** Product UI type. Compact pane titles. Body is 14px. No optical-size SF Back labels.

### Hierarchy

- **Display** (600, 22px / `1.375rem`, 1.25): drill-in screen titles (member identity, Pulse sub-screens).
- **Headline** (600, 16px / `1rem`, 1.2): chart titles, list titles, sticky table context.
- **Title** (500, 16px / `1rem`, 1.25): compact pane titles in a board header (Pulse, Roster, Settings). Not 30px.
- **Body** (400, 14px / `0.875rem`, 1.45): copy, table cells, button labels.
- **Label** (500, 13px / `0.8125rem`): helper text, status, quiet control captions.

### Named Rules

**The Geist Rule.** Load Geist. Until it is wired, `ui-sans-serif` is the fallback, not a San Francisco look to preserve.

## Layout

Landscape station canvas **1180×820** (`#station-canvas`, `experience-ipad-viewport`). Host viewports narrower than 1180 scale the whole canvas; do not add responsive layout breakpoints for phone widths on this surface. Gray **presentation letterboxing** outside the canvas on wide desktop is intentional — not part of the app shell.

### Station app shell

Signed-in staff and member UIs use **`.app-shell.templates-layered-shell`** (`dist/templates-layered.css`). New staff/member routes belong in this shell unless the screen is full-bleed (welcome, sign-in, live session). **Pulse** is the reference for boards inside `shell-main`.

- **Fill the tablet interior:** The shell is **100% width and height** of `#app`. No outer inset, no floating device card, no rounded wrapper on the main column.
- **Column layout:** **`station-header`** (~44px) + **`shell-main`** + **`station-footer`** (~56px, staff only), **gap 0**. Styles live in `dist/station-chrome.css` with `dist/templates-layered.css` tokens.
- **Status header (staff and member):** Full width, quiet gray (`--templates-shell-bg`). Leading: team logo + clinic name. Trailing: quiet status icons — unit readiness (italic **K** glyph only; screen readers use “Kinmetrix unit”), Bluetooth, battery, Wi‑Fi — then short date and time (compact menu-bar style, tabular). Bottom **1px `var(--border)`**. Team block is identity only — not a navigation control.
- **Main column:** `--surface` / page white. **Staff:** one continuous **`--templates-shell-bg`** frame (header, footer, and **8px** side columns) wraps a white **`shell-main`** inner screen (**8px** corner radius, **1px** hairline on all four edges); header/footer content aligns to the inner screen column. **Member:** main stays full width under the header. Long screens scroll inside **`shell-main`**.
- **Staff footer:** Full width, same gray band, top hairline. **Lock** leading; center **Find**, **Pulse**, **Roster**, **Settings** (device status dot on Settings); trailing clinician switcher. Icon above label (~48px+ targets). Active item: **weight 700** and soft glyph background — not a sliding pill, not the board Selected Edge.
- **Member shell:** Same header; **no** footer nav.
- **Pane wrappers:** `.settings-hub-pane`, `.pulse-scroll-clip` in this shell are **layout only** — transparent, **0 radius**, no outer border, no pane shadow. Hairline boards live inside, same language as Pulse.

### Team appearance (welcome, kiosk sign-in, signed-in)

Settings → Preferences splits appearance into **Frame** and **Main screen** (`contentTheme` on `:root` via `applyAppearanceFromTeam`).

- **Frame:** Photo/color backdrop and header/footer text on the **welcome monument** and the **signed-in station chrome** (header band, staff footer frame). Does not paint the sliding kiosk sign-in card interior.
- **Main screen:** Light/dark tokens (`--surface`, `--ink`, inputs, CTAs) for **signed-in** `shell-main` content and for kiosk **member** and **staff** sign-in cards (`.day-core` on `member-sign-in` / `staff-sign-in`). Welcome tap-to-start copy stays on frame styling; only the sign-in card pane follows Main screen theme.

Obsolete patterns (do not reuse): **left icon rail**, squircle outer panes, `--templates-pane-shadow` on the main wrapper, a gray **column** between rail and main (legacy layout), or a nested white “card” inset with shadow inside `shell-main`. Staff **side gutters** beside inset `shell-main` are intentional.

Spacing is a **4px grid**. Padding inside a cell: **8 / 12 / 16**. Section stacks that are **not** a shared-edge board use **24px**. Shared-edge boards use **gap 0**. Do not invent 10px, 11px, 13px, or 15px gaps.

Every staff pane is a **board**, not a Card: no pane padding, no pane radius, no shadow. Title sits in a compact 44px header with a bottom hairline. Screen actions sit on the trailing side of that title row (`settings-pane-head-actions`): Roster Add member, New template, form Save. Those controls are 44px pane-controls, same as Member New, Continue, and Profile Edit / Save / Cancel / Details. Below the header, one outer hairline; inner regions share 1px edges. Title and table head stick while the board scrolls. Sticky heads keep their divider with `box-shadow: 0 1px 0 var(--line)` (tables: `border-collapse: separate` on the grid; do not rely on collapsed `border-bottom`). List and table **rows use a bottom hairline only** — never sibling `border-top` plus `border-bottom`.

Settings hub is a **grid of equal cells** (icon, title, status, chevron) that share edges. Protocol is **value rows in a board**, not a form of gray chips and not a wrapping Card.

### Named Rules

**The Tablet Pointer Rule.** The product is a shared landscape iPad. There is no hover. Do not style `:hover` as a real state. `:hover` after a tap can stick as a gray flash. Use rest, `:active` (press), and selected only.

**The Shared Edge Rule.** Adjacent cells do not sit in a gutter. They share a 1px `--border`. No floating island Cards.

**The Bottom Hairline Rule.** Pulse lists, Roster tables, and any board list: each row’s divider is `border-bottom: 1px solid var(--line)` only. Do not pair that with `tr + tr` / `.row + .row { border-top }` or with `border-collapse: collapse` — those double at rest and the head line vanishes when body rows slide under a sticky header. Sticky column heads own the line (`thead` or `.pulse-operations-sticky` `box-shadow: 0 1px 0 var(--line)`). Do not add a footer `border-top` against the last row.

Drill-in pages use a slim breadcrumb row above the main identity/title header. Ancestors are quiet ghost links with 44px hit targets. New template sits on the title row, not the trail. Member New and Continue stay on the identity row, not the trail. Settings drill-ins include the current page as plain text in the trail (`aria-current="page"`). Help stays ancestors only. When the title is a person, the current location is also in the trail. Follow the entry context (Roster, Find, Pulse, or Settings). Member self-service never exposes staff destinations. Live sessions omit the trail. Do not style trail links with `:hover`.

## Elevation & Depth

Flat. Depth is a **1px border**. The only shadow is a light popover lift (`0 4px 24px oklch(0.145 0 0 / 0.12)`). Modal backdrops use a consistent 6px background blur over the scrim; dialog surfaces stay opaque and sharp. Respect reduced-transparency preferences by retaining the scrim without blur. No large modal drop shadows, gray wells behind grouped rows, or card lift.

### Shadow Vocabulary

- **Popover lift** (`box-shadow: 0 4px 24px oklch(0.145 0 0 / 0.12)`): DropdownMenu, Popover, Sheet overlay panel.
- **Selected edge:** inset bottom 2px, as in Named Rules. Not a drop shadow.

### Named Rules

**The Border Not Fill Rule.** Interactive rows are transparent at rest and when selected. A gray fill on a control at rest or as a selected chip reads as disabled; do not use it. Press is `:active`, not hover.

## Shapes

Station chrome is **0 radius**: boards, cells, KPI tiles, segments, inputs in a board, lists, sheets that match the board. Do not mix 11px / 12px / 16px one-off radii. Do not use `corner-shape: squircle` on the board clip.

Popovers stay 0 radius as well; lift comes from the shadow, not the corner.

## Components

Closed kit. Need a ninth piece? Add it here first, then use it. Map names even in vanilla HTML. **Card** and **ToggleGroup** are retired.

### Buttons

- **Shape:** 8px radius on every action button (44px pane-control and 44px primary). Shared-edge cells in a board stay 0 radius.
- **Pane control (`button.pane-control`):** Inset control on a flat chrome row — not a shared-edge cell. `border-radius: 8px`, **44px** tall, 14px label, 16px horizontal padding. Outline default; ink fill with `.primary`; transparent with `.ghost`. Use beside a title: pane headers, member identity (New, Continue), Profile Edit / Save / Cancel / Details. Do not use a shorter chip next to a heading.
- **Primary:** `--primary` fill, `--primary-foreground` text. Press at 90% opacity. One per obvious action in a group.
- **Pane header rule:** Every primary (and outline secondary) control in a compact pane header uses **pane-control** — never square `.button.primary` alone. Screen actions — including form Save — live in `settings-pane-head-actions` on the trailing side of the title row. Do not disable Save; if it cannot persist, say why on tap. Do not add Save on Pulse, Find, Waiver, Device, Preferences, Staff access, the assessment chooser, or member New. Dialog footers and in-board toolbars keep square 44px buttons unless listed above.
- **Outline:** transparent fill, `--border` stroke, `--foreground` text. Secondary actions (or use `pane-control` without `.primary`).
- **Ghost:** no stroke. No hover wash. Back, icon buttons, quiet period text, tertiary actions.
- **Destructive:** `--destructive` for discard only.
- **Focus:** 3px ring using `--ring`, offset 2px.
- **Press:** scale 0.97 on `:active` (100ms).

Back is a ghost Button with a chevron-left, `--foreground` color, not `--signal` blue.

### Board / Containers

- **Corner Style:** 0
- **Background:** `--background`
- **Shadow Strategy:** none at rest
- **Border:** 1px `--border` on the outer clip; interior rules only between cells
- **Internal Padding:** 0 on the board. Cells pad themselves (16px typical)
- **Screen action:** 44px pane-control in the compact title row (`settings-pane-head-actions`). Protocol and ROM put Save there with the rest of Settings, not under the preview. No after-field Save row, no sticky footer.
- **Settings cell:** equal tiles in a hub grid that share edges. Icon, title, status in `--muted-foreground`, chevron. The whole cell is the hit target.
- **KPI tile:** board cell. Title, value, sparkline. Selected cell uses the Selected Edge. Tapping swaps the chart and list below in place.

### Inputs / Fields

- **Style:** 1px `--input` border, `--background` fill, 0 radius, 44px height, 14px text.
- **Focus:** `--ring` ring. No glow.
- **Error:** `--destructive` border.
- **Value row:** inside a board. Label on the left (title), value in `--muted-foreground`, chevron. Transparent at rest. Opens a Popover, never a native select.

### Navigation (templates rail)

Staff left rail: **Find**, **Pulse**, **Roster**; **Settings** (hub for Team, Device, templates, and preferences); clinician switcher; **Lock**. Team logo in the wordmark opens team settings. **Team** and **Device** are not separate rail destinations.

Station chrome is **`station-chrome.css`** + **`templates-layered.css`**, not shadcn Sidebar and not the legacy left rail or `172px` `--sidebar` column. `--sidebar-*` tokens remain for compatibility only where old CSS still references them.

### Popover / Sheet

Popover and DropdownMenu: `--popover` surface, 1px border, popover lift, 0 radius. Keyboard: Escape closes, click outside closes. Sheet is the same language for Edit (team profile) and longer pickers. Exercise-mode picker is a Popover with a list plus pad preview, plus Don’t show again for the compact list.

### Segment (replaces ToggleGroup)

Hairline group: 1px `--border`, transparent track, 0 radius, 44px items, interior vertical rules. Unselected text is slightly quiet. Selected is weight 600 plus the Selected Edge — not `--accent`, not `--muted` track, not a sliding pill.

Use this for period presets, Sessions / Assessments filters, and any other exclusive choice in a board.

### Signature: chart + list

Custom plot inside the board, under the KPI row. One series for the selected KPI. Matching list under the chart in the same board. Combined activity by default; optional Sessions / Assessments split as Segment filters, not a third copy of the chart.

## Do's and Don'ts

### Do:

- **Do** compose screens from Button, board, value row, Popover/Sheet, Segment, Sidebar, and KPI tile only.
- **Do** use token names, 8 / 12 / 16 padding, and gap 0 on shared-edge boards.
- **Do** put Settings, protocol, Roster, and Pulse on the same 1px board language. Pulse is the reference, not an exception.
- **Do** use bottom-only hairlines on list/table rows and a sticky-head `box-shadow` divider (Bottom Hairline Rule).
- **Do** keep radials, mode renders, and live canvases custom inside the board.
- **Do** keep 44px minimum hit targets on the iPad canvas.
- **Do** put screen actions (Save, New template, Add) on the trailing side of the compact title row.
- **Do** use rest, press (`:active`), and selected. This is a tablet station; there is no hover.

### Don't:

- **Don't** add Apple grouped-list chrome, blue Back tints, or San Francisco as the design face.
- **Don't** wrap a pane in a Card (`xl` radius, 16px pane padding, gutter between islands) or restore a squircle **outer** shell card around `shell-main`.
- **Don't** put a gray gutter between the templates rail and the main column; the hairline is the only separator.
- **Don't** use collapsed table borders or sibling `border-top` plus `border-bottom` on the same list.
- **Don't** use a muted-track ToggleGroup or a gray selected fill.
- **Don't** put a gray fill on a tappable row or period control (rest or selected).
- **Don't** style `:hover` as a real state. Taps on iPad can leave a hover wash stuck.
- **Don't** use native `<select>` or an undocumented control invented in the feature file.
- **Don't** restyle one screen with leftover `--page` / `--ink` / `--soft` tokens.
- **Don't** drop shadcn/React into this vanilla `dist/` app as a side effect of matching the look. Match tokens and parts in CSS. A React rebuild is a separate decision.

### Breadcrumb

A separate 44px row above the page header, using `--background`, `--muted-foreground`, and `--foreground`. Do not put a divider on the trail; trail and title are one chrome band. The identity/title header owns the 1px `--border` line (member tabs keep their own line under the tab row). Use an ordered list in `nav[aria-label="Breadcrumb"]` and small chevron separators. Put `aria-current="page"` on the last item only when that item is the current location and the title is not already that name. Below the breadcrumb, place identity and linked program context on the left, with New and Continue program on the right. Tabs occupy their own row beneath the identity header. Keep these actions in the same location across Overview, History, Programs, and Profile; do not add a bottom session-action bar.
