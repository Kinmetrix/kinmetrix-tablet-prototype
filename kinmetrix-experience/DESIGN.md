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

<!-- impeccable:design-map -->
Name: Kinmetrix Experience
Colors: background oklch(1 0 0), foreground oklch(0.145 0 0), card oklch(1 0 0), card-foreground oklch(0.145 0 0), popover oklch(1 0 0), popover-foreground oklch(0.145 0 0), primary oklch(0.205 0 0), primary-foreground oklch(0.985 0 0) (+24 more in the frontmatter)
Fonts: Geist (display, headline, title, body, label)
Spacing: xs 4px, sm 8px, md 12px, lg 16px, xl 24px
Radius: sm 0, md 0, lg 0, xl 0
North Star: "The Clinic Console"
Rules:
- The Closed Token Rule. New CSS uses these names (`--background`, `--primary`, `--border`, …).
- The Accent Is Not Selected Rule. `--accent` is not a selected fill, not a hover color, and not a period chip.
- The Geist Rule. Load Geist.
- The Tablet Pointer Rule. The product is a shared landscape iPad.
- The Shared Edge Rule. Adjacent cells do not sit in a gutter.
- The Bottom Hairline Rule. Pulse lists, Roster tables, and any board list: each row’s divider is `border-bottom: 1px solid var(--line)` only.
- The Border Not Fill Rule. Interactive rows are transparent at rest and when selected.
Elevation:
- Popover lift: 0 4px 24px oklch(0.145 0 0 / 0.12)
- Selected edge: inset bottom 2px, as in Named Rules.
Don't:
- Don't add Apple grouped-list chrome, blue Back tints, or San Francisco as the design face.
- Don't wrap a pane in a Card (`xl` radius, 16px pane padding, gutter between islands) or restore a squircle outer shell card around `shell-main`.
- Don't put a gray gutter between the staff frame columns and `shell-main`; hairlines and the inset white screen are the only separation (no legacy left-rail column).
- Don't use collapsed table borders or sibling `border-top` plus `border-bottom` on the same list.
- Don't use a muted-track ToggleGroup or a gray selected fill.
- Don't put a gray fill on a tappable row or period control (rest or selected).
- Don't style `:hover` as a real state.
- Don't use native `<select>` or an undocumented control invented in the feature file.
- Don't restyle one screen with leftover `--page` / `--ink` / `--soft` tokens.
- Don't drop shadcn/React into this vanilla `dist/` app as a side effect of matching the look.
Do:
- Do compose screens from Button, board, value row, Popover/Sheet, Segment, and KPI tile only.
- (+7 more)
Map: dist/templates-layered.css
Map: dist/station-chrome.css
Map: dist/
Full: .impeccable/design-full.md (read a section when you need its detail)
