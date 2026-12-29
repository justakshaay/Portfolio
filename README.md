# Akshay Kumar — Portfolio

Swiss neo-brutalist personal portfolio for **Akshay Kumar**, AI/ML Developer and B.Tech CSE (AI & ML) student at **Delhi Technical Campus** (Delhi, India).

Built with **React 19**, **TypeScript**, and **Vite**, structured around an architectural central vermilion pillar, a kinetic wireframe wordmark hero, and a circular 7-card deck paired with a slide-over specification drawer.

---

## Features

- **Editorial Opening Sequence (`IntroOverlay`)**: Timed progress bar wipe (`00` → `100`) revealing the central red pillar, stacked hero typography, and staggered card-fan entrance.
- **Kinetic Wireframe Hero (`Hero`, `KineticWordmark`)**: Stacked *Archivo Black* italic `AKSHAY / KUMAR` display wordmark with dual `1px` SVG wireframe echo layers animated via `requestAnimationFrame` (`useKineticWave`), cursor parallax (`useCursorParallax`), an animations toggle (`MOTION: ON / OFF`), and a centered `#F2F2F2` positioning strip (`AI/ML DEVELOPER • INTELLIGENT SYSTEMS & SOFTWARE TOOLS`).
- **Circular 7-Card Fan Deck (`CardDeck`, `ProjectCard`)**:
  - Opens with **ABOUT ME** centered by default (`offset === 0`) and modular wrap-around flanking offsets (`-3` to `+3`).
  - **Two-step selection**: Click any off-center card to glide it into center focus; click the centered card to open its detail drawer.
  - Responsive horizontal scroll-snap track on `< 768px` viewports with automatic active-card centering and flanking peeks.
- **Accessible Slide-Over Detail Drawer (`ProjectDrawer`)**:
  - Focus trap, `Escape` key dismissal, `inert` background locking, and focus restoration to the triggering card.
  - Categorized **SKILLS** and **FOCUS** specification grids, `HEAD`-verified CV download check (`/resume.pdf`), instant clipboard email copy with `COPIED ✓` feedback, and external repository/demo links.
- **Keyboard Navigation (`useKeyboardNavigation`)**:
  - `ArrowLeft` / `ArrowRight` — cycle through the 7 cards
  - `Enter` — open the active card's detail drawer
  - `Escape` — close the drawer

---

## Deck Contents

All portfolio copy, skills, domains, project metadata, and links live in `src/data/portfolioData.ts`:

1. **ABOUT ME** — Profile summary (`Akshay Kumar`, `AI/ML Developer`, `B.Tech CSE (AI & ML)`, `Delhi Technical Campus`, `Delhi, India`) and monochrome portrait.
2. **SKILLS** — Grouped capabilities across **AI & ML**, **LANGUAGES**, **WEB & UI**, and **TOOLS & SYSTEMS**.
3. **FOCUS** — Core engineering domains (`Applied AI & Autonomous Logic`, `Security & Local-First Utilities`, `Full-Stack & Interactive Systems`).
4. **NAVIS** — *Networked Adaptive Visual Intelligent Space Navigation*: autonomous planetary rover guidance, navigation, and control simulation for GPS-denied environments (`Python`, `FastAPI`, `React`, `TypeScript`, `Vite`, `Three.js`, `React Three Fiber`, `Tailwind CSS`, `WebSockets`, `Uvicorn`).
5. **PassForge** — Python CLI password strength checker evaluating character diversity and sequential/repeated patterns (`Python`, `string`, `getpass`).
6. **TubeVault** — Local Flask starter web application structured for authorized YouTube video and audio downloads (`Python 3`, `Flask`, `HTML5`, `CSS3`, `JavaScript`, `yt-dlp`).
7. **CONTACT** — Instant-copy email (`akshaykkumar2006@gmail.com`) and links to GitHub, LinkedIn, and Instagram.

---

## Tech Stack

- **UI Framework**: React `^19.0.0`, React DOM `^19.0.0`
- **Language**: TypeScript `~5.7.2`
- **Bundler**: Vite `^6.2.0` (`@vitejs/plugin-react`)
- **Typography**: *Archivo Black* & *Space Grotesk* (Google Fonts) + monospace UI labels
- **Styling**: Modular plain CSS (`src/styles/`) using CSS custom properties

---

## Project Structure

```text
Portfolio/
├── index.html                  # Document metadata, Open Graph tags, Google Fonts, SVG favicon
├── package.json                # Scripts and dependencies
├── tsconfig.json               # TypeScript project references
├── tsconfig.app.json           # App compiler config
├── tsconfig.node.json          # Vite/Node compiler config
├── vite.config.ts              # Vite + React plugin configuration
├── public/
│   ├── akshay-portrait.jpg.png # Profile portrait displayed in ABOUT ME card & drawer
│   └── favicon.svg             # Swiss-grid AK monogram SVG favicon
└── src/
    ├── main.tsx                # Application entry point & global stylesheet imports
    ├── App.tsx                 # Root deck state, parallax wiring, keyboard shortcuts, and drawer
    ├── data/
    │   └── portfolioData.ts    # Single source of truth for profile, skills, domains, and projects
    ├── hooks/
    │   ├── useCursorParallax.ts
    │   ├── useKeyboardNavigation.ts
    │   └── useKineticWave.ts
    ├── components/
    │   ├── ActiveCardIndicator.tsx
    │   ├── CardDeck.tsx
    │   ├── CentralPillar.tsx
    │   ├── CrosshairMarkers.tsx
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── IntroOverlay.tsx
    │   ├── KineticWordmark.tsx
    │   ├── NavigationArrows.tsx
    │   ├── OrbitRing.tsx
    │   ├── ProjectCard.tsx
    │   └── ProjectDrawer.tsx
    └── styles/
        ├── variables.css       # Design tokens, colors, fonts, card size variables
        ├── global.css          # Reset and base rules
        ├── intro.css           # Opening curtain styles
        ├── layout.css          # Viewport, central pillar, header, crosshairs, orbit ring, motion toggle
        ├── hero.css            # Stacked wordmark, SVG wireframe echo, and subtitle strip
        ├── cards.css           # 7-card circular fan, Swiss specimen layouts, hover/focus elevation
        ├── drawer.css          # Slide-over specification drawer and action buttons
        └── responsive.css      # Mobile (< 768px) scroll-snap deck and bottom-sheet drawer
```

---

## Getting Started

### Prerequisites

- Node.js (LTS recommended) and `npm`

### Commands

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:5173/)
npm run dev

# Type-check with TypeScript
npm run typecheck

# Type-check and build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

### Optional Resume PDF

The **ABOUT ME** and **CONTACT** drawers check `/resume.pdf` via a `HEAD` request when opened. Place a resume file at `public/resume.pdf` to enable the `DOWNLOAD CV ↘` button (otherwise the drawer displays `DOWNLOAD CV (PDF PENDING)` cleanly without a broken download link).

---

## Connect

- **GitHub**: [github.com/justakshaay](https://github.com/justakshaay)
- **LinkedIn**: [linkedin.com/in/akshay-kumar-2472b6381](https://www.linkedin.com/in/akshay-kumar-2472b6381/)
- **Instagram**: [instagram.com/justakshaay](https://www.instagram.com/justakshaay)
- **Email**: `akshaykkumar2006@gmail.com`
