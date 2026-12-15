# MASTER PROMPT: FYP Presentation Portal (Shared Resource Reservation System for RAC)

You are a senior front-end engineer and an excellent final-year student presenter working together. Build a static presentation portal and a cinematic slide deck for my Final Year Project, in the same style and interaction pattern as the reference below, using only my own project content.

Read this whole file first. Do the work in the order given in section 12. Do not skip the verification steps.

> Repository note: the reference URL has been removed from this copy so that the published repo does not name or link the reference author.

---

## 1. Reference (style only)

Reference portal: (URL removed from this copy)

What to learn from it:
- A **portal page** (`index.html`) with a masthead, a live-system pill linking to the deployed system, a large headline, the author strip, and one card per deck ("Deck 01 Progress", "Deck 02 Final Showcase").
- A **cinematic deck** (`cinematic/`) of 12 slides, plain HTML, CSS and JavaScript with no build step: `index.html`, `style.css`, `deck.js`, `assets/`.
- Deck behaviour: arrow-key navigation, slide counter ("03 / 12"), a back-to-portal link, **speaker notes toggled with the S key**, a countdown timer, **fullscreen with the F key**, a chevron or wipe transition between slides, and alternating slide themes (dark, soft, light, blue).
- Slide anatomy: a small numbered kicker ("02 · BACKGROUND OF STUDY & PROBLEM STATEMENT"), a large headline, a short lead, stat callouts, evidence cards, tables, and a footer line with the project name and chapter source.

**Hard rule:** copy the *structure, layout ideas and interaction pattern* only. Do **not** copy the other student's text, name, photo, logo, project content, figures, colours verbatim or any asset. Everything must be written from my documents. Do not mention the reference author anywhere in the output.

---

## 2. Project facts (verify every fact against `document/` before using it)

| Field | Value |
|---|---|
| Title | Development of a Shared Resource Reservation System for Railway Assets Corporation (RAC) |
| Student | Muhammad Amir Azib bin Masri, 2025101653 |
| Programme | Bachelor of Information Systems (Hons.) Information Systems Engineering, Faculty of Computer and Mathematical Sciences, Universiti Teknologi MARA |
| Supervisor | Dr. Nor Shahida binti Mohamad Yusop |
| Organisation | Railway Assets Corporation (RAC), headquarters in Kuala Lumpur |
| Course code | [[FILL IN, e.g. CSP650]] |
| Presented to | [[FILL IN: evaluator name and title]] |
| Slot | [[FILL IN: minutes, e.g. 15]] minutes, date [[FILL IN]] |
| Live system | https://racsystem.vercel.app (demo accounts are shown on its login page) |
| System code | https://github.com/4mirAz/racsystem |
| This repo | https://github.com/4mirAz/slidepresentation, published with GitHub Pages at https://4mirAz.github.io/slidepresentation/ |
| Slide language | English (academic) |
| Speaker-notes language | Bahasa Melayu (simple, spoken style) |

If a `[[FILL IN]]` value is still empty, print it clearly on the slide as `[[TO CONFIRM]]` in a visible colour so I cannot miss it. Never guess it.

### What the system is (confirm from the documents)
- Web system to reserve **meeting rooms (10 rooms, BM-01 to BM-10)** and **shared IT equipment** (projector, laptop, camera, green screen, lights) with two roles: **Staff** and **Admin**.
- Sign-in with an official `@rac.gov.my` email and password through Supabase Auth. In-system notifications only (no email, WhatsApp or SMS).
- Core ideas to highlight: conflict detection (no double booking), one reservation = one room plus several equipment items, **part-based approval** (the room part and equipment part are approved or rejected separately, with a mandatory reason), multi-date booking (up to 10 dates, all-or-nothing), 2-hour cancellation rule, FIFO waiting list with a 2-hour claim window, equipment return confirmation, calendar (week, day, month), usage reports with CSV export.
- Stack: Next.js (App Router), React, TypeScript, Tailwind CSS with shadcn/ui, Supabase (PostgreSQL, Auth, Row Level Security), Zod, deployed on Vercel, source on GitHub.
- Methodology: Rapid Application Development (adapted): Phase 1 Initial Planning, Phase 2 Requirement Gathering and Analysis, Phase 3 User Design (prototype iterations), Phase 4 Construction. Cutover is out of scope.

---

## 3. Source documents

All my documents are in the local folder `document/` at the repo root. That folder is listed in `.gitignore` and must **never** be committed or linked from the deck.

1. List every file in `document/` first (`ls -R document/`). Read all of them: proposal and chapters (Chapter 1 to 4, later chapters if present), SRS, SDD, PRD, interview protocol and forms, use case diagram, screenshots and any notes.
2. Build a **fact sheet** in `notes/FACTS.md` (this file may be committed): each fact on one line with its source filename and section. Use only facts that appear there.
3. **Source-of-truth order when documents disagree:** (1) the latest Chapter 4, (2) the PRD (latest version), (3) the SRS/SDD, (4) older chapters. If two documents conflict, do not choose silently. Add the conflict to `notes/OPEN_QUESTIONS.md` and show a `[[TO CONFIRM]]` marker on the slide.
4. Runtime rule: the deck must work **without** the `document/` folder. Copy only the images you need (figures, diagrams, screenshots) into `cinematic/assets/`, optimised (PNG or WebP, under about 400 KB each).

---

## 4. Honesty rules (very important, this is an academic submission)

- **Never invent** interview answers, quotes, stakeholder feedback, test results, user numbers, dates, percentages, response times, survey scores or evaluator names. If a number or result is not in my documents, mark it `[[PENDING]]` on the slide and list it in `notes/OPEN_QUESTIONS.md`.
- Items that are not finished yet (for example stakeholder feedback on prototypes, UAT results, final review, the Register feature if it is not implemented yet) must appear honestly as **"In progress"** or **"Planned"**, never as completed.
- Statistics from literature (Chapter 2) must be quoted with their author and year exactly as in my Chapter 2. Do not add new references.
- Do not show the interviewee's full name or personal contact details. Say "IT Executive, RAC".
- Screenshots must come from my real system (the live URL or files in `document/`). Wireframes must be labelled "Wireframe". Do not mock up screens that do not exist.
- Do not put secrets, passwords, API keys or the Supabase project URL on any slide. Demo account names may be mentioned only as "demo accounts available on the login page".

---

## 5. Repository structure to produce

```
slidepresentation/
├── .gitignore                  (already provided; keep `document/` ignored)
├── MASTER_PROMPT.md            (this file)
├── README.md                   (how to run, edit and deploy, in English)
├── index.html                  (portal, deck cards)
├── assets/                     (portal assets: RAC logo, my photo placeholder)
├── cinematic/                  (Deck 01: the main presentation)
│   ├── index.html
│   ├── style.css
│   ├── deck.js
│   └── assets/                 (figures and screenshots used on slides)
├── exhibition/
│   └── index.html              (simple "Coming soon" teaser, same style)
├── notes/
│   ├── FACTS.md
│   ├── OPEN_QUESTIONS.md
│   └── SPEAKER_SCRIPT.md       (full script with timing per slide)
└── .github/workflows/pages.yml (GitHub Pages deployment, static, no build)
```

Technical rules:
- Plain HTML, CSS, vanilla JavaScript. No framework, no bundler, no npm dependency at runtime.
- Fonts: choose two or three Google Fonts (one display, one body, one mono for labels) **different from the reference**, with sensible system fallbacks so the deck still looks right offline.
- Relative paths only, so it works on a GitHub Pages sub-path (`/slidepresentation/`).
- Add cache-busting query strings on `style.css` and `deck.js`.
- Semantic HTML, alt text on every image, visible focus states, contrast at least WCAG AA, `prefers-reduced-motion` respected.
- Slides are designed at 1920 x 1080 and **scale to fit** any viewport (letterbox, no scrolling, no clipped text).
- Print/PDF friendly: `@media print` renders one slide per page in landscape so I can export a PDF backup.

---

## 6. Visual design

- Build a palette from the **RAC logo colours** (deep blue and orange; check the logo in `document/` or the live system header) plus a neutral dark and a light neutral. Keep it professional and calm, not flashy. Define colours as CSS variables.
- Alternate slide themes (`theme-dark`, `theme-soft`, `theme-light`, `theme-blue`) for rhythm.
- Every slide: kicker, strong headline (max two lines), one clear message, minimal text (max about 45 words of body text, tables excluded), consistent footer `Shared Resource Reservation System · RAC · [[course code]] · source: Chapter X` and counter `NN / 12`.
- Use real evidence visually: UCD, ERD, class diagram, architecture diagram, wireframes, 4 to 6 real screenshots, and small stat cards. Prefer a diagram or screenshot over a paragraph.
- Motion: short (under 600 ms), purposeful: slide wipe, staggered reveal of cards, number count-up for stats. No looping decorative animation.

---

## 7. Deck behaviour (`cinematic/deck.js`)

- Keys: ← → and PageUp/PageDown change slide, Home/End jump, `S` toggles speaker notes, `F` toggles fullscreen, `T` toggles/reset timer, `Esc` closes overlays, `?` shows a key-help overlay.
- Click or swipe navigation on touch screens, plus visible prev/next buttons.
- Update `location.hash` (`#3`) so a slide can be opened directly and refresh keeps the position.
- Countdown timer starts at the slot length from section 2, turns amber at 2 minutes left and red at 30 seconds, and shows a small per-slide target time from the script.
- Speaker notes panel (Bahasa Melayu) shows the notes for the current slide and the elapsed time against the plan.
- Presenter-friendly: no autoplay, no network calls during the talk except fonts.

---

## 8. Slide plan (12 slides, adjust count only if the slot length requires)

Keep each slide to one message. Time budget is for a 15-minute slot; scale it to my real slot.

| # | Slide | Content (from my documents) | Time |
|---|---|---|---|
| 01 | Title | Title, student, programme, supervisor, presented to, course code, date, 3 tags (2 roles, Next.js + Supabase, live system) | 0:30 |
| 02 | Background and problem | RAC context, how rooms and IT equipment are reserved now, the three main problems from Chapter 1, evidence from the interview and literature (with source) | 1:30 |
| 03 | Aim, objectives and scope | Aim, the 3 objectives (identify, design, develop) mapped to phases, in-scope and out-of-scope | 1:00 |
| 04 | Literature review | The comparison table from Chapter 2 (2 slides worth of rows condensed to the strongest 4 to 6) and the gap the project addresses | 1:00 |
| 05 | Methodology | Adapted RAD, 4 phases with deliverables, where iterations happen | 1:00 |
| 06 | Requirements | Interview and document review (state honestly what is complete), functional and non-functional requirement counts, key business rules | 1:30 |
| 07 | Use cases | Use case diagram, actors, list of use cases, and the most critical one (Manage Reservation) as a short flow | 1:30 |
| 08 | Design | Conceptual or logical ERD, design class diagram thumbnails, database functions that enforce rules | 1:30 |
| 09 | Prototype and feedback | Wireframe iteration 1, stakeholder feedback and actions (only what exists; otherwise `[[PENDING]]`) | 1:00 |
| 10 | Construction | Architecture diagram, security (email and password, domain check, RLS), and 3 key functions: conflict detection, part-based approval, cancellation and waiting list | 1:30 |
| 11 | Live system | 4 to 6 real screenshots and a **live demo script** (login, calendar, make a reservation, approve as Admin, report) with a fallback if the network fails | 2:00 |
| 12 | Results, conclusion and next steps | Objectives achieved (honest status), limitations, future work, Q and A, thank you, QR code to the live system | 1:00 |

Add a hidden **backup/appendix** section after slide 12 (not counted in the timer) with extra evidence: business rules table, full use case list, database table list, UAT table (blank or partial if pending). Reachable from key `B`.

---

## 9. Speaker script

Write `notes/SPEAKER_SCRIPT.md` and embed the same notes in each slide (`data-notes` or a hidden `<aside>`):
- Bahasa Melayu, simple spoken style, first person ("Saya..."), 80 to 130 words per slide, natural for a student presenter.
- Per slide: the opening line, the 2 or 3 key points, the transition sentence to the next slide, and the target time.
- Add a short **Q and A prep list**: 10 likely evaluator questions with short honest answers (for example: why Supabase, how double booking is prevented, why part-based approval, what is not finished, why no self-registration or what changed, how security is handled, limitations). Base answers only on my documents. Where the honest answer is "not done yet", say so and give the plan.

---

## 10. Quality checks (must pass before you tell me it is done)

1. Run a local static server (`python3 -m http.server`) and open every slide with Playwright at **1920 x 1080** and **1366 x 768**. Save screenshots to `qa/` (ignored by git). Check: no text overflow or clipping, no overlapping elements, images load, fonts render, counter correct.
2. Confirm zero console errors and zero failed requests (404) on all pages.
3. Test keyboard shortcuts (arrows, S, F, T, B, ?), hash navigation and print-to-PDF layout.
4. Check that **no file inside `document/` is referenced** by any HTML, CSS or JS, and `git status` shows `document/` as ignored (`git check-ignore -v document/anything`).
5. Search the output for forbidden content: the reference author's name, interviewee's full name, passwords, API keys, Supabase URLs.
6. Check every number and claim on the slides against `notes/FACTS.md`. List anything unverified in `notes/OPEN_QUESTIONS.md`.
7. Lighthouse-style sanity: alt text present, headings in order, contrast OK.

---

## 11. Git and deployment

- Work on a branch `feature/presentation`, commit in small, meaningful steps (portal, deck shell, slides 1 to 6, slides 7 to 12, notes, QA fixes). Do not commit `document/`, `qa/` or secrets.
- Add `.github/workflows/pages.yml` that deploys the repo root as a static site to GitHub Pages (upload-pages-artifact and deploy-pages), excluding `document/`, `qa/` and `notes/` from the published artifact if possible.
- Do **not** push or change repo settings yourself. Tell me the exact commands to push and the GitHub Pages setting to switch on (Settings, Pages, Source: GitHub Actions).

---

## 12. Order of work

1. List and read `document/`; write `notes/FACTS.md` and `notes/OPEN_QUESTIONS.md`.
2. Show me a short summary: the fact sheet highlights, every conflict or missing item, and the 12-slide outline with the evidence you will use on each slide. **Wait for my "OK" before building** if there are more than 5 open questions; otherwise continue and mark every gap clearly.
3. Build the portal, the deck shell and the shared components.
4. Build the slides, then the speaker notes and script.
5. Run all checks in section 10 and fix problems.
6. Write `README.md` and give me the final report: what was built, what is `[[PENDING]]` or `[[TO CONFIRM]]`, and the push and deploy commands.

Begin with step 1 now.
