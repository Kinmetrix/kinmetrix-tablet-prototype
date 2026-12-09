# Kinmetrix experience prototype

Interactive browser exploration for a landscape iPad. Built from the product brief, using the engineering prototype as domain reference.

## Run locally

From this directory: `yarn install` once, then `yarn dev`, and open http://localhost:4173/ (redirects to **station-host.html**, which scales the fixed **1180×820** station for narrow windows such as Cursor’s browser). Direct app document: `index.html?station=inner` inside the iframe. No build step (`serve` is fetched on first `dev` via npx). Alternatively: `python3 -m http.server 4173 --directory dist`. The 3D study uses a locally vendored Three.js runtime. Reload the page clears in-memory changes.

**Settings redesign compare** (design review): http://localhost:4173/settings-links-compare.html — three interactive hub directions (prototype only). Archived card/pattern lab: `dist/archive/settings-links-card-pattern-lab.html`.

After JS changes: `yarn check` (syntax plus `review/` integration checks).

User-visible copy is product-ready (no demo/prototype labels); stub behavior is documented in [`prototype/docs/placeholders.md`](../prototype/docs/placeholders.md).

## Station demo credentials

For internal testing (not shown in the UI):

- **Staff access**: pick Sam, Jordan, or admin Casey, enter any four-digit PIN, then continue.
- **Member sign-in**: Defaults are **name and date of birth** plus **QR**. **Member ID** is off until turned on in Settings → Preferences. Fixture last name + DOB: Morgan **03/15/1992** → Alex; Thompson **07/22/1998** → Maya; Kim **05/10/1995** → Daniel. Fixture Member IDs: Alex **NS-1042**, Maya **NS-2218**, Daniel **NS-3301**. Member ID asks *Is this you?* before opening the workspace. Wrong values show *No matching member.*
- **Scan with the Kinmetrix app** opens illustrative QR and station code; encoded link `https://app.kinmetrix.com/station/pair?token=…` is not live. **Already opened this on your phone?** moves through waiting → signed in as Alex Morgan.
- **Walk-up switches** (admin, Preferences): name and date of birth, QR, and Member ID are independent. Staff access stays on. If every member path is off, idle only shows staff access.
- **Member station access** (admin, Preferences): **Full member home** (default) or **Session only** (today’s programs and New; no history or profile).
- **Lock** returns to the welcome card. With member walk-up on, **Tap to sign in** is the member path and the clinic chip is **Staff access**. If every member path is off, idle is staff-only. Fresh stations default to **Member self-service**.

## iPad canvas on the web

The station is a **fixed 1180×820** canvas. **`station-host.html`** wraps `index.html?station=inner` in a scaled iframe so CSS breakpoints always see **1180×820** — responsive `max-width` rules do not run on the station chrome. `experience-stage.js` sets `experience-ipad-viewport` and logical height inside the inner document. The sidebar stays full height; **Pulse and other long screens scroll inside the main pane** so the nav is not clipped. Wide desktops may get `experience-presentation` (centered block, gray backdrop). Print escapes the host.

PostHog was not queried in-repo for dominant iPad sizes; revisit `--experience-logical-width` in `dist/experience-stage.css` when analytics are available.

## Session modes (vocabulary)

**Exercise modes** in the New picker are **Isometric**, **Isokinetic**, **Eccentric**, and **Range of motion** (range of motion is assessment-only). **Endurance is not a mode** — it is a **hold style on Isometric**:

- **Timed** — hold for a set number of seconds (2–15 in setup).
- **Endurance** — hold with no countdown; the rep ends when effort releases or drop/cap rules fire.

Choose **Timed** vs **Endurance** in session setup, program templates (when mode is Isometric), and team assessment defaults. Session labels use **Isometric · Endurance** when the endurance hold style is active; reports may show **Sustained effort** for the primary metric.

## Explore

Use **Settings** at the bottom of the sidebar to choose Light or Dark appearance. This preference persists locally without changing the active session. Mode selection explains each option’s purpose; radials are prominent throughout preparation, live work, and review.

- The sidebar owns global navigation: **Find**, **Pulse**, **Roster**, and **Templates** above; **Device**, **Settings**, the clinician avatar switcher, and **Lock** below (icon above label, Slack-style active squircle). The wordmark shows the **team logo** from station settings. There is no duplicate top bar. The rail stays a left sidebar on the fixed station canvas.
- Start in Find with no member preselected. The idle Find screen stays minimal—heading, prompt, and search—until you type. Search by name, or use Roster for the full table. Selecting a result opens that member’s workspace.
- Roster provides member search, clinician/program filters, sortable columns, and direct workspace/Profile access. Columns adds clinician, height, body weight, and activity level to the default performance view.
- Templates opens Assessments, Sessions, and Programs libraries. Programs still separates reusable templates from Assigned plans. Create/edit a program template, assign an independent copy, and continue it through the shared session setup. Existing person-level New → Program creation remains available.
- Overview shows the latest result. History and Programs have their own member tabs. Continue program and New sit in the member header; Profile holds personal details and working settings.
- Start an assessment or session, review settings, then begin. The mode picker explains each assessment or session option.
- On **Isometric**, try **Timed** and **Endurance** hold styles in setup. Try **Range of motion** (detected or manual completion) and **Eccentric** as separate modes in the shared flow.
- Live work is one screen for the person on the machine and for staff. **Complete session** finishes remaining reps and opens the report. ROM settings stay pending until a coach reviews and applies them.
- Reports switch between force, stability, and paired symmetry on one large radial. Tap an angle for direction details, then explore its reps. Separate views hold the full direction table, history, and session notes. **Export** groups PDF / Print and CSV, with kg/lb/N and a chart-orientation preview. Email is labeled Coming soon. PDF includes all sections; CSV exports session measurements.
- Session history has compact radar previews: solid session measure, dotted stability, forward at top. Tap any row to open its report. Matching measures share a scale; incomplete sessions show a placeholder.
- In a report, **Explore reps** opens angle → compare reps → inspect a rep. Toggle traces, switch angles on the radial, and drag across the chart or use the time slider for exact samples. Isometric examples expose the stable window and all six detail metrics; print and CSV retain those values.
- Profile shows height, body weight, handedness, activity level, activity/sport, and goals. Clinicians can Edit, Save, or Cancel; members have a read-only view. These edits and drafts remain in browser memory, separate from assessed limits and session target force.
- Use Ella to explore a first assessment without a baseline.
- Switch staff from the sidebar avatar: Sam, Jordan, or admin Casey. Casey can open **Staff access** in Settings to choose who each staff member may work with and which jobs they may do. There is no whole-clinic roster toggle. Casey starts with no members, so Pulse, Roster, and Find stay empty until members are given.
- Use **Lock** to return to the station sign-in screen (unified welcome; see **Station demo credentials**).

- Session setup has one row per direction. Edit tilt in the row, use **Apply Forward to all**, and change mode from the title. A range test saves **degrees** on the person after coach confirm (skip keeps the old map). Workouts use a **session / template percent** of that stored range for far end or hold; start tilt stays 5° / 10° at the back. Rep end logic is device-side (simulated). **Isometric · Endurance** has release rules; Eccentric has speed and a force cap. Other modes have a **Challenge weight**: reps start counting only above it, and in Isokinetic it follows the target automatically (1 kg under) and the pad stops if effort stays below it. Earlier setup mockups are in `mockups/`.

## Boundaries

All people, authentication, permissions, force/movement readings, scoring, and device behavior are simulated. Data lives only in browser memory. Reports use illustrative fixtures, not captured session telemetry. Stable-window statistics describe generated example traces; window detection and stability scoring are not implemented. No hardware commands are sent. A production security model, sensor completion rules, calibrated ROM coordinates, clinical scoring, advanced multi-step program authoring, persistence, and native iPad implementation remain separate work.

## Verification

Browser checks at **1180 × 820**: core session journey, member private exit, first ROM approval state, staff-assigned roster, member isolation, endurance release, and setup acknowledgement. Automated checks: `yarn check` (`check:syntax` includes `dist/nav-icons.js` and other dist scripts; `check:review` runs `review/*.cjs`). Browser simulation does not establish native iPad or hardware readiness.


The New flow starts with Assessment, Session, or Program. **Assessment** modes: Isometric, Isokinetic, Eccentric, and Range of motion. **Session** modes: Isometric, Isokinetic, and Eccentric. **Isometric** sessions and program templates also set **Hold: Timed or Endurance** (not a fourth exercise mode). Programs support a simple repeated-mode plan with session-count progression, saved only in demo memory. The Overview radial retains stability and symmetry information.

## Rendered Isometric example

Open `/isometric-preview.html` for the standalone study, or choose Isometric in the New picker and use the enlarge control. The user preferred a rendered explanation over an interactive model viewer. This first example uses a generated soft technical render of a neutral mannequin: neutral head, forehead contact, fixed-position push, then release. Pause/Replay and step inspection are available in the full example. The picker loads an image and animation controller, with no WebGL or model download.

Isokinetic now also has a rendered example at `/isokinetic-preview.html`, integrated into both assessment and session pickers. The head approaches the sensor, then follows the pad while a single rigid arc rotates through the stationary holder. The rail never interpolates between different shapes or changes scale during animation. Neutral, Contact, Move and End controls pause at inspectable poses; Pause and Replay control the full sequence. Eccentric and Range of motion reuse the same rendered scenes with mode-specific motion and annotations; the Isometric preview can show a timed or **endurance** hold illustration via `?mode=endurance` (hold style, not a separate picker mode).

The Isokinetic scene uses generated transparent parts and a stationary plate, saved under `dist/assets/renders/isokinetic-*.png`. The arc's rotation is deliberately rigid; the neck junction remains a blended 2D illustration rather than a fully rigged anatomical model. Range, speed and return are illustrative and are not hardware calibration.

The image is generated with built-in image_gen, using the supplied machine/contact image and soft technical style reference. Source asset: `dist/assets/renders/isometric-poses-v1.png`. Two rendered poses are blended for approach/release, with a fixed sensor layer; effort changes only after contact. This is a concept animation, not a calibrated simulation or final continuously rendered video.

The earlier WebGL study remains at `/motion-study.html` as an unused reference. Its locally vendored Three.js files and original supplied GLB copy remain available; the user's source GLB and FBX are unchanged.


## Annotated mode picker

Each **session mode** in the New picker uses a short summary plus a larger annotated rendering. The modal has no separate caption, meter row or next-step paragraph. Blue shows user effort at the forehead; a rail-following arrow shows motion, with amber used for the opposing device movement in Eccentric. The effort HUD is qualitative and sits inside the scene. The Isometric example covers timed holds; an **endurance** hold variant (untimed hold/release) is available on the standalone isometric preview page, not as its own picker entry. Range of motion shows a stop-at-limit cue and retains coach review.

The corner controls pause or enlarge the example inside the current modal. **Back to modes** or Escape restores the same picker, selected person/mode, scroll position and playback state. A second Escape closes the picker. Standalone reference pages: `/isometric-preview.html` (optional `?mode=endurance` for the endurance **hold style**), `/isokinetic-preview.html?mode=eccentric`, and `?mode=rom`. These are instructional concepts using existing rendered assets, not new hardware simulations.


The mode demonstrations run at **2× illustrative speed** (4.75–6.2 seconds per loop). Moving modes use a continuous generated mannequin layer with a deforming neck and fixed shoulders, replacing the detached neck blend. The arc still rotates as a rigid part. Source asset: `dist/assets/renders/isokinetic-person-v2.png`.


## Directional setup

Choose a mode from the setup dropdown, then review directions, reps and force. Tap the radial or a direction row to inspect its settings. Isokinetic defaults to **10–33° for rear/rear diagonals** and **5–33° elsewhere**. Start/end tilt can be edited per direction for this session and reset to its source. Valid applied personal degree limits override defaults when available; existing percentage-only profile data does not fabricate degree limits. Invalid ranges block Begin, and configured tilt is carried into the simulated session and result record.


Every mode now has an editable starting tilt: **10° at rear/rear diagonals, 5° elsewhere**. **Isometric** holds (timed or Endurance) keep that tilt during the rep; Isokinetic also exposes its end tilt. Eccentric and ROM keep their existing motion behavior. Edits are separate for each mode and direction and appear in the simulated live session.

## Report comparison

Reports now show changes beside the current results and overlay the previous comparable session by default. Blue solid = selected session; gray dashed = previous, with dates and a shared radial scale. Comparisons match person, mode, purpose, directions and reps. First sessions show a baseline, and unchanged/lower results are represented directly. Force symmetry uses average pair match in the headline; the original example score remains in detail.

Directions & reps adds a small Avg rep sparkline for each angle, using the same average trace as the detailed viewer and shared force/time scales. The traces have no axes or extra controls. Demo history includes a synthetic earlier Isometric assessment for the comparison example.

## Person-specific programs

A person’s **Programs** tab shows their assigned plan, completed visits, and upcoming sessions. The chart compares results and targets; filter by angle. Expand a completed row for the saved per-angle weights, results, notes, and report. Completed targets remain snapshots even when future plan settings change. Dynamic targets are calculated at setup from the assessment.

## Checks

From this directory:

```sh
yarn check
```

Or run `yarn check:syntax` / `yarn check:review` separately.

The redesign is independent of the `prototype/` route inventory and its verification harness. GitHub Pages serves this folder at `/experience/` from `dist/`. The unused WebGL model study is omitted from that deploy because of file-size limits.
