# Glossary

Product vocabulary for the Kinmetrix clinic tablet prototype. Use these terms in screens, PRDs, and copy.

## Session building blocks

| Term | Definition |
| --- | --- |
| **Program** | Ordered set of Groups for a member. |
| **Group** | One session (workout) with multiple Steps. |
| **Session** | A single non-assessment run (one Group) or a one-off visit with the chosen exercise mode. Contrasts with **assessment**. |
| **Step** | One exercise at a single rotator angle (one direction) inside a Group. |
| **Template** | Reusable Program / Group / Step definition used to create member or team content. |
| **Protocol session** | Assessment configuration (target weight, angles, reps, direction flags). |
| **Assessment batch** | One completed round of assessments across rotator angles. |
| **Protocol assessment** | Config for one assessment at one rotator angle inside a batch. |

## Exercise types

| Term | Definition |
| --- | --- |
| **Isometric** | Hold at a fixed arc position. Not the same as **Endurance** (see hold styles below). |
| **Timed hold** | Isometric hold for a fixed duration in seconds. |
| **Endurance hold** | Isometric hold with no countdown; the rep ends on effort release or configured rules. A **hold style**, not a separate exercise mode alongside Isometric / Isokinetic / Eccentric. |
| **Isokinetic** | Move through an arc (start and final arc angles). |
| **Rotator angle** | Device direction for a step (0°, 45°, 90°, … 315°). |
| **Arc angle** | Position along the movement arc (range of motion). |
| **Target weight** | Target force (kg) for a step or assessment. |

## Analysis (what the UI shows)

| Term | Definition |
| --- | --- |
| **User analysis** | Aggregated results for a completed Group or Assessment batch (symmetry, stability, average force, ROM). Primary object on history, compare, and detail screens. |
| **Frame analysis** | Per-rep building block behind user analysis. Not shown as its own screen. |
| **Stable weight (sw)** | Mean force (kg) while force is held steadily. |
| **Stable duration (sd)** | How long the stable region lasted (frames). |
| **Ramp duration (rd)** | Frames from start of contraction to the stable region. |
| **Std dev** | Force consistency in the stable region. |
| **Symmetry score** | Aggregate left/right and related direction pairs; closer to 0 is better. |
| **Range of motion (ROM)** | Average motion across assessed directions. |
| **Stability** | Consistency metric per direction or overall. |

## Clinic context

| Term | Definition |
| --- | --- |
| **Team** | Clinic / org roster the shared iPad is signed into. |
| **Member** | Athlete or patient on the team. _Avoid_: user, athlete (as the product noun). |
| **Staff** | Person who runs the shared station (sign-in, roster, sessions). _Avoid_: clinician, coach, operator (as the product noun). |
| **Admin** | **Staff** role that can set who may work with which **Members** and what those staff may do. Casey Patel is an admin in Experience. _Avoid_: clinic admin, team admin. |
| **Team settings** | Station area for roster, columns, templates, waiver, and device. |
| **Member ID** | Identifier the **Team** already owns, stored on a **Member**. Optional. Unique on that **Team** when set. The **Team** may change the on-screen label. Used as a walk-up lookup when that **Team** enables it. _Avoid_: clinic ID, membership ID, username, password. |
| **Sign-in method** | Independent on/off paths for walk-up: name and date of birth (default on), QR (default on), **Member ID** (default off). **Staff start** is always on. _Avoid_: login, account, clinic ID. |
| **Member station access** | **Team** setting for what a **Member** may open after identity: full member hub, or **session only**. Independent of **sign-in method**. |
| **Session only** | **Member station access** where the **Member** may run today’s assigned work and start other exercises. Previous sessions, profile, and other hub areas stay behind **Staff**. |
| **Staff start** | **Staff** PIN, then pick a **Member**. Not a **sign-in method**. Always available for a **Member** with no **Member ID**. |
| **Team account** | Email and password for the **Team** on a shared station. Staff switch or sign out of this to use another **Team**. |
| **User account** | Email and password for a person (companion app later). Not the usual path on a shared station. One current customer uses it as the only person on their device. |
| **Waiver** | Consent step before some member flows. |
| **Device** | Hardware station (calibration, control, live run). Prototype screens are placeholders. |
