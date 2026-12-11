# Placeholders

Flows in this repo are **intentionally incomplete in behavior and data**—fixtures, no live APIs, simulated device paths. They are still **product UI**: copy should read like the shipping Kinmetrix app, not like a labeled stub.

**Do not** put prototype, demo, synthetic, simulated, or “preview” disclaimers in user-visible strings (screens, toasts, chips, modals, print/CSV, compare pages included).

**Do** document what is fake here and in `kinmetrix-experience/README.md` (credentials, demo shortcuts). Agents: run repo-home skill **`product-surface-copy`** before stakeholder demos or when adding routes.

When proposing features, treat placeholders as **unfinished backend/device**, not as permission to write meta copy on screen.

## Hardware / device

Depends on BLE, sensors, or station firmware. Layout and interaction may ship; streams and commands do not.

| Area | Pages | What’s stubbed (behavior) |
| --- | --- | --- |
| Calibration | `device-calibration.html` | Tare / weight flow; live force stream |
| Device control | Ignored slug `device-control` (not mirrored); related control UI if linked | Live device commands |
| Device list / modify | Ignored (`device-list`, `device-modify`) | Pairing / edit hardware |
| Live exercise | `exercise.html` | Real-time capture, thresholds, finish rules |
| Run group during capture | Parts of `run-group.html` after start | Device-driven step advance |

**Copy:** Use normal product language for labels and states. Note live-vs-stub behavior in this table, not on the page.

## Legal / consent

| Area | Pages | What’s stubbed (behavior) |
| --- | --- | --- |
| Waiver required home | `home-waiver.html` | No real `requires_waiver` flag |
| Sign waiver | `sign-waiver.html` | Signature popover is UI-only; nothing persists |

## Auth and access

| Area | Pages | What’s stubbed (behavior) |
| --- | --- | --- |
| Login / password | `login.html`, `password-login.html` | No auth; index bypasses login |
| Password reset / set | Ignored (`password-reset`, `set-password`) | Out of mirror |
| Staff access | Experience welcome · staff switcher | Pick staff and enter a four-digit PIN; the prototype accepts any PIN |
| Member station sign-in | Experience member sign-in | QR/link not live; phone path completes as Alex. **Use name and date of birth** and **Member ID** match fixture roster values (see experience README); no live directory lookup. Walk-up switches and session-only access live on Staff access (in-memory team settings) |
| Team appearance | Experience Settings → Preferences | Frame tone, frame background (presets/solids), and content theme are **team** settings (`state.team.appearance`, mirrored to `localStorage` as `kinmetrix-team` in the prototype). Per-clinician overrides are out of scope. |

## Data and backend

Most surfaces use **fixtures** (hardcoded lists, charts via `data-chart`, default avatars). Do not:

- Call APIs or persist forms unless a PRD explores a specific integration story
- Enforce validation beyond visual required-field hints
- Invent live sync, offline queues, or notification systems in HTML without product intent

Stub **data** here; keep **copy** neutral and complete-looking (e.g. “Coming soon” instead of “not wired in the prototype”).

| Area | Pages | What’s stubbed (behavior) |
| --- | --- | --- |
| Personal working range by direction | Experience Profile → Details | Per-rep travel, last-session delta, and 3D pad cue are fixtures. Saved max degrees come from the member’s confirmed ROM map. Device rotator is illustrative, not live telemetry. |

## Ignored routes (not shipped as pages)

See `.screenignore` / `screen-ignore.md`. Common reasons: dead route, duplicate hub, or hardware-heavy surface left out of the mirror. Inventory may still list them in `screens.json`.

## When proposing a feature

1. If the change touches a row above, say which **behavior** is stubbed and whether the work is chrome-only or a full product redesign of that flow.
2. Prefer member day, roster, programs, templates, history, and compare before deep device work.
3. Add or update a row in the right table when you introduce a new stub—**never** add on-screen “this is fake” copy.
4. Before review: `yarn run check` in `kinmetrix-experience`; run **`product-surface-copy`** discover on touched JS/HTML.

## Related docs

| Doc | Use |
| --- | --- |
| `kinmetrix-experience/README.md` | Station demo credentials and runtime notes |
| `kinmetrix-experience/DESIGN.md` | Visual system for experience edits |
| Repo-home `.cursor/skills/personal/product-surface-copy/` | Repeatable copy sweep workflow |