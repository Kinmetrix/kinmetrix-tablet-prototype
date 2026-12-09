# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Staff run a shared landscape iPad at a Kinmetrix station. Members (athletes) walk up to sign in and view sessions. An admin can open Staff access to choose who each staff member may work with and which jobs they may do, plus default station entry. Admins do not see every member unless those members were given to them.

*Inferred from `../prototype/docs/personas.md` and `README.md`.*

## Product Purpose

Kinmetrix Experience is the clinic shared-iPad station: members sign in, clinicians open the roster, and both run assessments and sessions on a fixed 1180×820 canvas.

*Inferred from `README.md` and `../prototype/docs/product.md`.*

## Positioning

A shared clinic station, not a personal phone app. Idle is a walk-up sign; after sign-in it is a console for assessments, sessions, and results.

## Operating Context

One iPad on a stand in a clinic. Member path: phone pairing (QR / station code) or confirm-on-station (name and date of birth, and optional Member ID). Staff path: pick staff and enter a PIN. Lock returns to idle.

## Capabilities and Constraints

- Canvas is 1180×820. Host viewports smaller than that scale the canvas; do not add phone breakpoints on station chrome.
- Pairing, QR, and encoded `app.kinmetrix.com/station/pair` links are not live. Waiting auto-completes as a fixture member.
- Station sign-in matches clinic file using the team’s walk-up switches: last name and date of birth, optional Member ID, and/or scan with the Kinmetrix app. Fixture roster only (no live directory). Staff pick a name and enter a four-digit PIN on Staff access; the prototype accepts any PIN. Session-only access hides history and profile after member sign-in.
- User-visible copy is product-ready (no demo/prototype labels).

## Brand Commitments

Name: Kinmetrix. Station team in this prototype: Northside. Wordmark and mark: `dist/assets/kinmetrix-full.svg`, `dist/assets/kinmetrix-mark-black.svg`. Team mark: `dist/assets/team-northside.png` (Northside fixture logo).

## Evidence on Hand

Northside name, logo, and “Shared station” are demonstration clinic data, not a live tenant. Pairing QR, and station code 482 193 are synthetic stand-ins for device/auth. Do not present them as live connectivity.

## Product Principles

- The idle screen is for the person standing at the iPad, not for a logged-in operator.
- One obvious start for members; clinician access stays secondary.
- After sign-in, the console visual system in DESIGN.md applies.
- Stub behavior stays off the glass.

## Accessibility & Inclusion

Touch-first. Controls on the iPad canvas are at least 44px. Copy and structure should remain usable without hover.
