# FYP Presentation Portal

Presentation portal and slide deck for the Final Year Project **Development of a Shared Resource Reservation System for Railway Assets Corporation (RAC)**, by Muhammad Amir Azib bin Masri (CSP650, Universiti Teknologi MARA).

- Live system: https://racsystem.vercel.app
- Published portal: https://4mirAz.github.io/slidepresentation/

## Contents

| Path | What it is |
|---|---|
| `index.html` | Portal, with a card for each deck |
| `cinematic/` | Deck 01: the 12-slide presentation (`index.html`, `style.css`, `deck.js`, `assets/`) |
| `exhibition/` | Deck 02: final showcase, "coming soon" for now |
| `deck-1/` | Archived progress deck (Chapters 1 to 3) |
| `notes/FACTS.md` | Every fact used on the slides, with its source |
| `notes/OPEN_QUESTIONS.md` | Values to confirm and items still pending |
| `notes/SPEAKER_SCRIPT.md` | Speaker script in Bahasa Melayu, timing per slide, and Q&A prep |

Plain HTML, CSS and JavaScript. There is no build step and no runtime dependency. The only network request is Google Fonts, and the deck falls back to system fonts offline.

## Run locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000/ for the portal, or http://localhost:8000/cinematic/ for the deck.

## Presenting

| Key | Action |
|---|---|
| `←` `→`, PageUp, PageDown, Space | Previous or next slide |
| `Home`, `End` | First or last slide |
| `S` | Speaker notes, with the target time and elapsed time against the plan |
| `F` | Fullscreen |
| `T` | Start or pause the 15-minute timer. `Shift`+`T` resets it. It turns amber at 2 minutes and red at 30 seconds. |
| `B` | Jump to the appendix (backup slides B1 to B5); press again to return |
| `?` | Keyboard help |
| `Esc` | Close notes and overlays |

- You can also click: the left third of the slide goes back, the rest goes forward. On touch screens, swipe.
- The URL hash keeps your position (`#7`, `#B2`), so a refresh stays on the same slide.
- The controls hide while idle and reappear when you move the mouse.

**PDF backup:** open the deck in Chrome or Edge, press `Ctrl`+`P`, choose "Save as PDF", and set Margins to None and Background graphics on. Each slide prints as one landscape page, followed by the appendix.

## Editing

- **Slide text:** each slide is one `<section class="slide">` in `cinematic/index.html`.
- **Speaker notes:** they are in the `<aside class="speaker-notes">` inside each slide. `notes/SPEAKER_SCRIPT.md` is generated from them, so regenerate it after changing the notes.
- **Timing:** `data-time` on each slide is the target in seconds, and `data-minutes` on `<main>` is the slot length.
- **Gaps:** anything marked `[[TO CONFIRM]]` or `[[PENDING]]` shows in red on the slide. Replace it once the value is known, and remove the item from `notes/OPEN_QUESTIONS.md`.
- **Caching:** after changing `style.css` or `deck.js`, bump the `?v=` query string in `cinematic/index.html`.
- **Sources:** source documents stay in a local `document/` folder, which is ignored by git and never linked from the deck. Copy only the images you need into `cinematic/assets/` as WebP or PNG under 400 KB.

## Deploy

The site is static, so GitHub Pages serves it straight from the branch, with no build step and no workflow.

1. On GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, the branch to **main**, and the folder to **/ (root)**, then press **Save**.
3. The site appears at https://4mirAz.github.io/slidepresentation/ after a minute or two. Every later push to `main` updates it.

The empty `.nojekyll` file tells Pages to serve the files as they are. Source documents (`document/`), QA output (`qa/`) and PDFs are ignored by git, so they are never published. `notes/` is published along with the rest of the repository.
