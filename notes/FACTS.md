# Fact Sheet

Every fact the deck may use, one per line, with its source. A claim that is not listed here does not go on a slide.

Source keys:
- **C1**: `Latest Chapter 1 FYP(MUHAMMAD AMIR AZIB BIN MASRI).pdf`
- **C2**: `chapter 2 latest- amir azib.pdf`
- **C3**: `improvement chapter 3 (1).pdf`
- **C4**: Chapter 4 Google Doc "Chapter_4_Results_and_Discussion (2)". This is a draft: several sections are still template text.
- **PRD**: `racsystem/PRD.md` v2.21
- **FIG**: `racsystem/docs/chapter4/figures/`
- **DESC**: `project description fyp.pdf`
- **MOT**: `ProjectMotivation.pdf` (early proposal slides)
- **REPO**: this repo's history (commit 8f41c7b, "Add course code CSP650")

Order of trust when sources disagree: C4, then PRD, then C3, C2, C1. Each disagreement is listed in `OPEN_QUESTIONS.md`.

## Identity

| Fact | Source |
|---|---|
| Title: Development of a Shared Resource Reservation System for Railway Assets Corporation (RAC) | C4 cover |
| Student: Muhammad Amir Azib bin Masri, 2025101653 | C1–C4 cover |
| Programme code: CDCS2666A | Owner, 16 Dec 2026 |
| Stakeholder: Miss Wan Norfaktiah, IT Executive, RAC (name shown on slide 1 at owner request) | Owner, 16 Dec 2026 |
| Slide 2 text (RAC statutory body context, three problems, two root causes with Otčenášková et al. 2014, possible solution) supplied by the owner | Owner, 16 Dec 2026 |
| Slide 4 literature table (Otčenášková 2014, Wang & Bie 2019, Adams 2023, Murin 2021) supplied by the owner | Owner, 16 Dec 2026 |
| Iteration 1 use case diagram (Staff, Admin; 11 use cases incl. Register, Manage Reservation includes Check Resource Availability) supplied by the owner | Owner, 17 Dec 2026 |
| Programme: Bachelor of Information Systems (Hons.) Information Systems Engineering | C1–C4 cover |
| Faculty: Faculty of Computer and Mathematical Sciences, Universiti Teknologi MARA | C1–C4 cover |
| Supervisor: Dr. Nor Shahida binti Mohamad Yusop | C1–C4 cover |
| Project period: March 2026 – July 2026 | C4 cover |
| Course code: CSP650 | REPO commit 8f41c7b (not in `document/`) |
| Live system: https://racsystem.vercel.app | PRD, Vercel deployment |

## Background and problem (Chapter 1)

| Fact | Source |
|---|---|
| RAC is a statutory organisation in the transport industry that manages, maintains and stores national railway assets | C1 §1.1 |
| Reservation of shared resources is manual, with no centralised database | C1 §1.1 |
| Staff book through WhatsApp messages, physical paper forms or verbal requests | C1 §1.1 |
| The workflow is split: meeting rooms go through the Meeting Room Admin (Admin Department); IT equipment goes through IT personnel (IT Unit) | C1 §1.1, §1.2 |
| Official forms are filled in only after availability is confirmed manually | C1 §1.1 |
| Figure 1.1 is the activity flow diagram of the current manual process | C1 §1.1 |
| Problems were observed and found in interviews during industrial training in the RAC IT unit, completed February 2026 | C1 §1.2 |
| Problem 1: overlapping reservations; the same room or IT equipment is booked by several people at once | C1 §1.2 |
| Problem 2: the workflow is split across two departments, and IT Unit records are on paper forms that can be misplaced | C1 §1.2 |
| Problem 3: no organised data, so report generation and capacity tracking are very difficult | C1 §1.2 |
| Wang & Bie (2019): manual reservation leads to low efficiency and information asymmetry | C1 §1.1 |
| Murin et al. (2021): no system automates timeslot allocation to avoid overlaps | C1 §1.2 |
| Zakarija et al. (2025): lack of an organised digital database makes report generation and capacity tracking difficult | C1 §1.2 |
| Aim: develop a centralised, web-based Shared Resource Reservation System for RAC that digitalises room and IT equipment reservation, removes information asymmetry, prevents scheduling conflicts and gives management a transparent view of availability and use | C1 §1.3 |
| Objective 1: to identify the requirements for a Shared Resource Reservation System for RAC | C1 §1.4 |
| Objective 2: to design a Shared Resource Reservation System for RAC | C1 §1.4 |
| Objective 3: to develop a Shared Resource Reservation System for RAC | C1 §1.4 |
| Scope: internal staff of RAC headquarters in Kuala Lumpur only | C1 §1.5, C4 §4.2.1, PRD §1 |
| Scope: meeting rooms and shared IT equipment only | C1 §1.5 |
| Out of scope: facility maintenance, external logistics assets, payment, billing, native mobile app | C1 §1.5, PRD §3 |
| Out of scope: email/WhatsApp/SMS notifications, Google Calendar/Outlook, automatic recurring bookings, public bookings | PRD §3 |

## Literature (Chapter 2)

| Fact | Source |
|---|---|
| MyDIGITAL target: 80% end-to-end online government service delivery by 2025 (Economic Planning Unit, 2021) | C2 §2.1 |
| Conti et al. (2019): real-time timeslot checks against the database help optimise use and prevent duplicate bookings | C2 §2.4.2 |
| Murin et al. (2021): a central database is the key to good reservation software | C2 §2.4.1 |
| Latifah & Ramelan (2022): historical data shows which assets are used often and which are underused | C2 §2.5.1 |
| Zakarija et al. (2025): automated graphical reports remove manual calculation from paper logs | C2 §2.5.2 |
| Three systems reviewed: Scheduling and Room Mapping Application (Muttaqien et al., 2024), WORQ (2024), FlySpaces (2024) | C2 §2.6 |
| Scheduling and Room Mapping Application: Next.js + TypeScript, genetic algorithm, for practical rooms in higher education | C2 §2.6 |
| WORQ: coworking space management, tailored to coworking, not internal corporate assets | C2 §2.6 |
| FlySpaces: public commercial marketplace, not an internal administrative tool | C2 §2.6 |
| Table 2.2 (from the page image): Scheduling app has no payment, calendar, real-time tracking, report or push. WORQ has all 12 features. FlySpaces has all except report generation. | C2 Table 2.2 |
| Table 2.2 RAC column: all features except payment integration | C2 Table 2.2 |
| Gap: most systems manage a single resource type; RAC needs rooms and IT equipment in one platform, with real-time availability and central booking management | C2 §2.7.1 |
| Methodologies compared: Waterfall, Agile, RAD | C2 §2.8 |
| Fauzi et al. (2023): RAD can save 21–120 days of development time, with a typical 60–90 day cycle | C2 §2.8.4–2.8.5 |
| RAD phases in the literature: Requirement Analysis, User Design, Construction, Cutover | C2 §2.8.3 |

## Methodology (Chapter 3)

| Fact | Source |
|---|---|
| Adapted RAD: Phase 1 Initial Planning, Phase 2 Requirement Gathering and Analysis, Phase 3 User Design (iterations), Phase 4 Construction | C3 Table 3.1 |
| Phase 1 deliverable: project proposal (informal interview, literature review via Google Scholar and IEEE Xplore, methodology selection) | C3 §3.2 |
| Phase 2 deliverables: activity diagram, use case diagram, domain class diagram, requirement specification (SRS) | C3 §3.3 |
| Phase 2 techniques: semi-structured face-to-face interview with the RAC IT Executive, document review of the "Borang Pinjaman Barangan IT", user-goal technique, UML in draw.io | C3 §3.3 |
| No online survey; the IT Executive's input was judged sufficient | C3 §3.2.1 |
| Phase 3 deliverables: feedback form (Google Form), design class diagram, prototype, design document, relational tables | C3 Table 3.1 |
| Phase 3 iterates: build, test with stakeholder by live demo, collect Google Form feedback, refine | C3 §3.4.4–3.4.7 |
| Phase 4 deliverables: complete system and user manual | C3 §3.5 |
| Cutover is not part of the adapted methodology | C3 Table 3.1 (four phases only) |

## Requirements and models (Chapter 4 §4.2)

| Fact | Source |
|---|---|
| The interview had 25 questions in nine themes | C4 §4.2.1 |
| Two user types: Staff and Admin | C4 Table 4.2, PRD §4 |
| Reservation lasts 30 minutes to 8 hours | C4 Table 4.2, BR2 |
| 16 functional requirements and 4 non-functional requirements | C4 §4.2.3 |
| NFR: web-based on desktop and mobile; only @rac.gov.my accounts; BM and English, light and dark theme; never double-book a room | C4 Table 4.5 |
| Use case diagram: two actors and 10 use cases (UC01–UC10) | C4 §4.2.5 |
| UC03 Manage Reservation always includes UC04 Check Resource Availability; UC05 Manage Waiting List extends it | C4 §4.2.5 |
| UC03 is the most critical use case | C4 §4.2.6 |
| Domain class diagram: eight main classes | C4 §4.2.7 |
| 10 business rules, BR1–BR10 | C4 Table 4.12 |

## Design (Chapter 4 §4.3)

| Fact | Source |
|---|---|
| Database designed at three levels: conceptual, logical, physical (Supabase PostgreSQL via SQL migrations) | C4 §4.3.1 |
| Database functions: check_room_conflict(), check_equipment_available(), create_reservations(), recalculate_reservation_status(), process_waiting_list(), generate_reference_number() (RAC-YYYY-XXXX) | C4 §4.3.1 |
| Trigger handle_new_user() creates a Staff profile for each new account | C4 §4.3.1 |
| An activity_logs table records approvals, rejections, cancellations and returns | C4 §4.3.1 |
| Design class diagram maps methods to server actions and DB functions (for example submitBooking(), checkRoomConflict()) | C4 §4.3.2 |
| Stack: Next.js 16.5 (App Router), React 19.3, TypeScript 5, Tailwind CSS + shadcn/ui 4.3, Supabase, Zod 4.6, date-fns, next-intl, next-themes, GitHub, Vercel, draw.io | C4 Table 4.8 |
| Prototype Iteration 1 has 11 interfaces (Table 4.9) | C4 §4.3.4 |

## Construction (Chapter 4 §4.4)

| Fact | Source |
|---|---|
| Architecture: browser → Next.js (pages, session, server actions, Zod, BM/EN) → Supabase (Auth, PostgreSQL, DB functions, RLS); GitHub + Vercel | C4 §4.4.1, FIG 4-16 |
| Conflict detection: two ranges overlap when existing start < requested end and existing end > requested start | C4 §4.4.2 |
| create_reservations() locks the requested resources and creates all reservations in one transaction | C4 §4.4.2 |
| Up to 10 dates per submission; if any date fails, none is created | C4 §4.4.2, FR6 |
| Part-based approval: one approval part for the room, one for the equipment; reason is mandatory for rejection | C4 §4.4.2 |
| Overall status: pending while any part is pending; approved if at least one part is approved; rejected if all are rejected | C4 BR7 |
| Cancellation: directly if more than 2 hours before start; otherwise a request with a reason that the admin confirms | C4 BR9 |
| Waiting list: first come first served; the first person has 2 hours to claim, then the next is notified | C4 BR10 |
| Equipment stays counted as borrowed until the admin confirms the return | C4 BR5 |
| Security: Supabase Auth email + password (hashed by Supabase), @rac.gov.my checked in the app, by a DB check constraint and by an auth hook; RLS on all tables; role checked on the server for every protected page and action | C4 §4.4.3 |
| Reports: today summary, total reservations, conflict rate, average approval time, cancellation rate, most used resources, monthly trend for 1 month / 6 months / 1 year, CSV export | C4 §4.4.2 |

## Resources (seed data)

| Fact | Source |
|---|---|
| 10 meeting rooms, BM-01 to BM-10 | PRD §5, `racsystem/supabase/seed.sql` |
| IT equipment: Projector ×5, Laptop ×8, Camera ×3, Green Screen ×2, Lighting Kit ×4 | `racsystem/supabase/seed.sql` (initial values, editable by Admin per PRD §14) |

## Changes after the Chapter 4 draft (PRD, approved by the owner)

| Fact | Source |
|---|---|
| v2.19 (14 Dec 2026): staff self-registration at /register with an @rac.gov.my email, no account approval | PRD |
| v2.20 (14 Dec 2026): Manage Users (UC11/FR13), where Admin deactivates or reactivates accounts and views history; no role change or delete | PRD |
| v2.21 (14 Dec 2026): the Reports menu is renamed "Dashboard"; PDF export via the browser print dialog, in addition to CSV | PRD |
| v2.17: /forgot-password only tells the user to contact the system administrator | PRD |

## Not finished (show as "In progress" or "Pending")

| Item | Source |
|---|---|
| Interview date is not filled in | C4 §4.2.1 ("on date of interview") |
| Stakeholder feedback for Iterations 1 and 2 (Tables 4.10, 4.11) is template text | C4 §4.3.5–4.3.6 |
| Final stakeholder review (Table 4.13) has "Yes / No" placeholders | C4 §4.4.5 |
| Supabase table screenshot (Figure 4.6) not inserted | C4 §4.3.1 |
| User manual (Appendix E) not seen | C4 §4.4.5 |
| Chapter 5 (conclusion) not in `document/` | — |
