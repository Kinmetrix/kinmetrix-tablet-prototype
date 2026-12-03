---
name: Kinmetrix Experience
description: Landscape clinic-iPad station UI, shadcn/ui visual system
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
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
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
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.625rem"
  xl: "0.875rem"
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
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "oklch(0.205 0 0 / 90%)"
    textColor: "{colors.primary-foreground}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.xl}"
    padding: "16px"
  settings-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "{rounded.xl}"
    padding: "16px"
  kpi-tile:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "0"
    padding: "16px"
  pulse-board:
    backgroundColor: "{colors.card}"
    textColor: "{colors.card-foreground}"
    rounded: "0"
    padding: "0"
  value-row:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "44px"
---

# Design System: Kinmetrix Experience

## Overview

**Creative North Star: "The Clinic Console"**

This is a shared landscape iPad station, drawn as a shadcn/ui product console, not as iOS Settings. Surfaces are white cards with a hairline border. Type is Geist. Actions are near-black filled buttons, outline buttons, and ghost buttons. Floating choices are popovers and sheets. The kit is closed: new screens compose these parts and do not invent a ninth control.

The incumbent Apple-like chrome is an anti-reference. Do not use San Francisco as the intended face, blue Back tints, inset grouped lists, gray pill fills on tappable rows, native `<select>`. Pulse radials, mode-picker renders, and live session canvases stay custom. Pulse chrome sits on the shell — no wrapping pane Card and no pane padding. KPI cells, chart, and list share 1px edges (no gutter). 0 radius, flat fills, no lift shadows. The Pulse title and table head stick while the board scrolls. Other screens still sit on Card surfaces and use the chart tokens.

**Key Characteristics:**

- Neutral shadcn tokens (`background` / `foreground` / `primary` / `muted` / `border`)
- Bordered cards, not grouped iOS lists
- 4px spacing grid; common gaps are 8 / 12 / 16
- One filled primary button per obvious action; everything else is outline or ghost
- Touch targets stay at least 44px on the iPad canvas (1180×820)

## Colors

Semantic shadcn pairs. Light values live on `:root`. Dark values override the same names under `.dark`. Frontmatter lists light. Do not introduce a second palette.

### Primary

- **Console ink** (`oklch(0.205 0 0)`): filled default Button, selected chrome, strong icons. Pair with **on-ink** (`oklch(0.985 0 0)`).

### Neutral

- **Page** (`oklch(1 0 0)`): app background.
- **Ink** (`oklch(0.145 0 0)`): default text.
- **Card** (`oklch(1 0 0)`): panels, settings cards, KPI tiles.
- **Wash** (`oklch(0.97 0 0)`): secondary, muted, and accent fills (hover rows, ghost active, ToggleGroup track).
- **Quiet text** (`oklch(0.556 0 0)`): descriptions, placeholders, helper text, values on rows.
- **Line** (`oklch(0.922 0 0)`): card borders, input borders, separators.
- **Ring** (`oklch(0.708 0 0)`): focus rings.

### Secondary

- **Destructive** (`oklch(0.577 0.245 27.325)`): delete, discard, invalid.
- **Online** (`oklch(0.63 0.14 155)`): Device / Settings status dot only. Not a brand fill.

### Tertiary

- **Plots** `--plot` / `--plot-fill`: data marks (radar fill, stroke, and dots; default plot strokes; Pulse KPI mini-charts with no up/down delta). These alias `--foreground`. `chart-1` … `chart-5` are unused shadcn leftovers, not plot marks.
- **Analysis types** (`--km-assessment-*`, `--km-session-*`, `--km-program-*`): match KinmetrixApp `ANALYSIS_THEME_TOKEN` — cyan, aquamarine, grape. Use on template library cards and analysis chrome only. Settings hub cards and icons are neutral; colour there is reserved for device status.

Dark mode uses the shadcn `.dark` scaffold: page `oklch(0.145 0 0)`, card `oklch(0.205 0 0)`, primary `oklch(0.922 0 0)`, borders `oklch(1 0 0 / 10%)`.

### Named Rules

**The Closed Token Rule.** New CSS uses these names (`--background`, `--primary`, `--border`, …). Do not add `--page`, `--ink`, `--soft`, `--signal`, or a one-off hex.

**The Accent Is Hover Rule.** `--accent` is a hover/selected wash. It is not a second brand color and not a disabled fill.

## Typography

**Display Font:** Geist (with `ui-sans-serif`, `system-ui`)
**Body Font:** Geist (same stack)
**Label/Mono Font:** Geist Mono for tabular metrics only

**Character:** Product UI type. Medium-tight tracking on titles. Body is 14px. No optical-size SF Back labels.

### Hierarchy

- **Display** (600, 30px / `1.875rem`, 1.15): screen titles (Pulse, Roster, Settings).
- **Headline** (600, 22px / `1.375rem`, 1.25): card and section titles.
- **Title** (600, 17px / `1.0625rem`, 1.3): row labels, KPI names, dialog titles.
- **Body** (400, 14px / `0.875rem`, 1.45): copy, table cells, button labels.
- **Label** (500, 13px / `0.8125rem`): helper text, status, quiet period control.

### Named Rules

**The Geist Rule.** Load Geist. Until it is wired, `ui-sans-serif` is the fallback, not a San Francisco look to preserve.

## Layout

Landscape station canvas **1180×820**. Sidebar on the left (~172px) using sidebar tokens. Main pane scrolls; the rail does not. Content width is the remaining column, not a marketing max-width. Host viewports narrower than 1180 scale the whole canvas; do not add responsive layout breakpoints for phone widths on this surface.

Spacing is a **4px grid**. Default inner gaps: **8 / 12 / 16**. Section stacks use **24px**. Do not invent 10px, 11px, 13px, or 15px gaps.

Settings is a **grid of equal Cards** (icon, title, status, chevron). Protocol is a **Card of value rows**, not a form of gray chips. Pulse is the **main column**, not a Card: no pane radius or shadow. Title and period sit in a compact header. Below that, **one 1px board** with an outer hairline; KPI cells, chart, and list share interior edges. Header and filters use 44px kiosk hit targets.

Drill-in pages use a slim breadcrumb row above the main identity/title header. Ancestors are quiet ghost links with 44px hit targets; the current location is plain text. Follow the entry context (Roster, Find, Pulse, or Settings). Member self-service never exposes staff destinations. Live sessions omit the trail.

## Elevation & Depth

Flat by default. Depth is a **1px border** on cards, popovers, and inputs. The only shadow is a light popover lift (`0 4px 24px oklch(0.145 0 0 / 0.12)`). No iOS material blur, no large modal drop shadows, no gray well behind grouped rows.

### Shadow Vocabulary

- **Popover lift** (`box-shadow: 0 4px 24px oklch(0.145 0 0 / 0.12)`): DropdownMenu, Popover, Sheet overlay panel.

### Named Rules

**The Border Not Fill Rule.** Interactive rows are transparent at rest. Hover uses `--accent`. A gray fill on a control at rest reads as disabled; do not use it.

## Shapes

Base `--radius` is **0.625rem** (10px). Derived: `sm` 0.375rem, `md` 0.5rem, `lg` 0.625rem, `xl` 0.875rem. Buttons and inputs use `md`. Cards and sheets use `xl`. **Pulse** uses `--pulse-radius: 0` on the board, KPI cells, chart, list, and Pulse controls. Do not mix 11px / 12px / 16px one-off radii.

## Components

Closed kit. Need a ninth piece? Add it here first, then use it. Map to shadcn names even in vanilla HTML.

### Buttons

- **Shape:** medium radius (`0.5rem`), height 44px, 14px medium label, 16px horizontal padding.
- **Primary:** `--primary` fill, `--primary-foreground` text. Hover at 90% opacity. One per obvious action.
- **Outline:** transparent fill, `--border` stroke, `--foreground` text. Secondary actions.
- **Ghost:** no stroke. Hover `--accent`. Back, icon buttons, quiet period text, tertiary actions.
- **Destructive:** `--destructive` for discard only.
- **Focus:** 3px ring using `--ring`, offset 2px.
- **Press:** scale 0.97 on `:active` (100ms).

Back is a ghost Button with a chevron-left, `--foreground` color, not `--signal` blue.

### Cards / Containers

- **Corner Style:** extra-large radius (`0.875rem`) except Pulse (`0`)
- **Background:** `--card`
- **Shadow Strategy:** none at rest
- **Border:** 1px `--border`
- **Internal Padding:** 16px
- **Settings card:** equal tiles in a hub grid. Icon, title, status in `--muted-foreground`, chevron. The whole card is the hit target.
- **Pulse board:** no wrapping Card and no pane padding. KPI cells, chart, and list share 1px edges with no gutter. Title and table head are sticky in the board scroll.
- **KPI tile:** Pulse board cell. Title, value, sparkline. Selected cell uses `--accent` wash only — no underline, no second boxed outline. Tapping swaps the chart and list below in place.

### Inputs / Fields

- **Style:** 1px `--input` border, `--background` fill, `md` radius, 44px height, 14px text.
- **Focus:** `--ring` ring. No glow.
- **Error:** `--destructive` border.
- **Value row:** inside a Card. Label on the left (title), value in `--muted-foreground`, chevron. Transparent at rest. Opens a Popover, never a native select.

### Navigation

Sidebar uses `--sidebar` tokens. Items are ghost rows, `md` radius, `--muted-foreground` at rest, `--sidebar-accent` when active. Icon above or beside label as the rail already does. Settings in the rail may show the online dot. Find, Pulse, Roster, clinician, and Lock stay; Team and Device move into Settings.

### Popover / Sheet

Popover and DropdownMenu: `--popover` surface, 1px border, popover lift, `lg` radius. Keyboard: Escape closes, click outside closes. Sheet is the same language for Edit (team profile) and longer pickers. Exercise-mode picker is a Popover with a list plus pad preview, plus Don’t show again for the compact list.

### Toggle Group

Replaces iOS segmented gray bars. Bordered group, `--muted` track, selected item `--background` with a light shadow. Period on Pulse is ghost text, not a ToggleGroup and not a gray bar.

### Signature: Pulse chart + list

Custom plot inside the Pulse board, under the KPI row. One series for the selected KPI. Matching list under the chart in the same board. Combined activity by default; optional Sessions / Assessments split as 1px outline filters, not a third copy of the chart.

## Do's and Don'ts

### Do:

- **Do** compose screens from Button, Card, value row, Popover/Sheet, ToggleGroup, Sidebar, and KPI tile only.
- **Do** use shadcn token names and the 8 / 12 / 16 gaps.
- **Do** put Settings and protocol chrome on bordered Cards. Pulse chrome is the 1px board.
- **Do** keep Pulse radials, mode renders, and live canvases custom on those Cards.
- **Do** keep 44px minimum hit targets on the iPad canvas.

### Don't:

- **Don't** add Apple grouped-list chrome, blue Back tints, or San Francisco as the design face.
- **Don't** put a gray fill on a tappable row or period control at rest.
- **Don't** use native `<select>` or an undocumented control invented in the feature file.
- **Don't** restyle one screen with leftover `--page` / `--ink` / `--soft` tokens.
- **Don't** drop shadcn/React into this vanilla `dist/` app as a side effect of matching the look. Match tokens and parts in CSS. A React rebuild is a separate decision.

### Breadcrumb

A separate 44px row above the page header, using `--background`, `--muted-foreground`, `--foreground`, and a 1px `--border` divider. Use an ordered list in `nav[aria-label="Breadcrumb"]`, small chevron separators, and `aria-current="page"` on the last item. Below the breadcrumb, place identity and linked program context on the left, with New and Continue program on the right. Tabs occupy their own row beneath the identity header. Keep these actions in the same location across Overview, History, Programs, and Profile; do not add a bottom session-action bar.
