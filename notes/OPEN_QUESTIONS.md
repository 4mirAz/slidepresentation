# Open Questions

Each item appears on the slides as `[[TO CONFIRM]]` or `[[PENDING]]` until it is answered.

## A. Missing values (from MASTER_PROMPT §2)

| # | Item | Status |
|---|---|---|
| A1 | Presented to: evaluator name and title | **Resolved 16 Dec 2026:** Ts. Dr. Maslina binti Abdul Aziz |
| A2 | Slot length in minutes | **Resolved 16 Dec 2026:** 15 minutes |
| A3 | Presentation date | **Resolved 16 Dec 2026:** 17 December 2026 |
| A4 | Course code CSP650 | **Resolved 16 Dec 2026:** CSP650 confirmed by the owner |

## B. Conflicts between documents

| # | Topic | Source A | Source B | Proposed |
|---|---|---|---|---|
| B1 | Self-registration | C4 FR1, UC diagram and §4.4.3: "no registration page, accounts are created by the administrator" | PRD v2.19: /register is built and live | **Decided: follow the live system.** Marked "PRD v2.19" on slides. Chapter 4 must be updated. Reason for the change still to be stated in Q&A 5. |
| B2 | Use case count | C4: 10 use cases (UC01–UC10) | PRD v2.20: UC11 Manage Users added | **Decided: follow the live system.** Figure 4.2 shown with a "+ UC11, added after Chapter 4" badge. |
| B3 | Reports vs Dashboard, CSV vs PDF | C4 FR15: Reports, CSV | PRD v2.21: menu "Dashboard", CSV + PDF | **Decided: follow the live system.** |
| B4 | Number of roles | C1 §1.5: three roles (Staff, Meeting Room Admin, IT Personnel) | C4 and PRD: two roles (Staff, Admin) | Use two roles (C4), and say the change came from requirements analysis |
| B5 | HQ location | C1 §1.2: "headquarters … in Putrajaya" | C1 §1.5, C4 §4.2.1, PRD: Kuala Lumpur | Use Kuala Lumpur |
| B6 | Push notifications | C2 Table 2.2: RAC column ticks "Push Notifications" | C4 and PRD: in-system notifications only, no email/SMS/WhatsApp | Say "in-system notifications" on the literature slide |
| B7 | Objective 3 | C1 §1.4: "to develop" | PRD §2: "evaluate with user testing (SUS, booking time, double-booking rate, approval time)" | Use C1's three objectives; keep evaluation as future work |
| B8 | Supervisor | C1–C4: Dr. Nor Shahida binti Mohamad Yusop (supervisor) | Early MOT slides: Dr. Suriyati binti Razali as supervisor, Dr. Nor Shahida as co-supervisor | Use C1–C4 (one supervisor) |
| B9 | NFR count | C4: 4 NFRs | PRD §10: 6 NFRs (adds performance < 2 s and free tier) | Use C4 (4) |

## C. Results not yet in the documents (shown as `[[PENDING]]`)

| # | Item |
|---|---|
| C1 | Interview date |
| C2 | Iteration 1 feedback from the Google Form (Table 4.10) |
| C3 | Iteration 2 changes and feedback (Table 4.11) |
| C4 | Final stakeholder review per FR (Table 4.13) |
| C5 | UAT or user testing results, SUS score, booking time, approval time (no figures in any document) |
| C6 | User manual (Appendix E) |
| C7 | Chapter 5: limitations and future work (not in `document/`); slide 12 will need these from you or a short list approved by you |

## D. Decisions about this repo

| # | Topic | Status |
|---|---|---|
| D1 | Old decks | **Resolved:** `deck-1/` kept as an archive card on the portal; `deck-2/` replaced by `exhibition/`. |
| D2 | Source documents | `document/` lives in `racsystem/`, not in this repo. The PDFs at this repo root are ignored by `*.pdf`; `document/` and `qa/` are now in `.gitignore`. |
| D3 | Screenshots | **Resolved:** slide 11 and appendix B5 use fresh screenshots of the live system (16 Dec 2026). Slide 9 uses Chapter 4 figures labelled "Iteration 1". |
| D4 | Chapter 4 to-do | Update Chapter 4 for /register (FR1, §4.4.3), UC11 Manage Users, Dashboard naming and PDF export (FR15). |
| D5 | Q&A 5 | State the real reason self-registration was added (PRD v2.19 records the decision but not the reason). |
