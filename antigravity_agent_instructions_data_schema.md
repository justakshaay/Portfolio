# Antigravity Build Instructions & Content Schema

Drop this file and `ARCHITECTURE.md` into the root of your Antigravity workspace. When you are ready to build, tell the Antigravity agent:
> *"Read `ARCHITECTURE.md` and `AGENT_INSTRUCTIONS.md`, then scaffold the complete portfolio application using the placeholder data below."*

---

## 1. Recommended File Structure

```text
src/
├── data/
│   └── portfolioData.ts      # All personal info, card definitions, and drawer case studies
├── components/
│   ├── HeaderGrid.tsx        # Top editorial labels, '+' registration marks, and side arrows
│   ├── KineticWordmark.tsx   # Solid H1 + 3 rAF hollow-stroke trailing wave layers
│   ├── FannedCardDeck.tsx    # Interactive playing-card arc + '▲ LABEL' indicator
│   ├── AmbientRing.tsx       # Slow-rotating circular SVG typography behind deck
│   └── DetailDrawer.tsx      # Slide-over modal/drawer for active card deep-dives
├── App.tsx                   # Viewport lock, keyboard/wheel listeners, state coordination
└── index.css                 # Google Fonts imports, CSS variables, reduced-motion rules
```

---

## 2. Portfolio Content Schema (`src/data/portfolioData.ts`)

Fill in your details below before or after scaffolding:

```typescript
export interface PortfolioCard {
  id: string;
  label: string;           // Shown below deck: e.g., "ME", "DEEP IMPACT", "POLESTAR 1:1"
  cardType: 'emblem' | 'portrait' | 'project';
  accentTheme: 'vermilion' | 'monochrome' | 'light';
  coverTitle?: string;
  coverSubtitle?: string;
  coverImage?: string;     // Place assets in /public/images/ (3:4 aspect ratio recommended)
  drawerContent: {
    heading: string;
    role: string;
    year: string;
    summary: string;
    highlights: string[];
    tags: string[];
    liveUrl?: string;
    repoUrl?: string;
  };
}

export const SITE_CONFIG = {
  topLeftLabel: 'WELCOME TO MY',
  heroWordmark: 'PORTFOLIO',
  ownerName: '[YOUR NAME]',
  ownerRole: '[YOUR DISCIPLINE / TITLE]',
  ambientRingText: 'DESIGN • MOTION • INTERACTION • PORTFOLIO • ',
  initialActiveIndex: 2, // Starts focused on the center-left featured card
};

export const PORTFOLIO_CARDS: PortfolioCard[] = [
  {
    id: 'card-01',
    label: 'PROJECT 01',
    cardType: 'project',
    accentTheme: 'monochrome',
    coverTitle: 'PROJECT ONE',
    coverSubtitle: '01 / FEATURED',
    coverImage: '/images/project-01.jpg',
    drawerContent: {
      heading: 'Project One Title',
      role: 'Lead Designer & Developer',
      year: '2026',
      summary: 'Replace with a concise 2-sentence overview of the problem, craft, and outcome.',
      highlights: ['Key interaction or visual achievement 1', 'Key technical or design metric 2'],
      tags: ['React', 'Motion', 'UI/UX'],
      liveUrl: 'https://example.com',
    },
  },
  {
    id: 'card-02',
    label: 'IDENTITY',
    cardType: 'emblem',
    accentTheme: 'vermilion',
    coverTitle: 'BRAND MARK',
    drawerContent: {
      heading: 'Visual Identity & Philosophy',
      role: 'Design Direction',
      year: '2026',
      summary: 'A short statement about your visual language, influences, and creative approach.',
      highlights: ['Swiss Grid Systems', 'Kinetic Typography', 'Tactile Web Interfaces'],
      tags: ['Branding', 'Art Direction'],
    },
  },
  {
    id: 'card-03',
    label: 'ME',
    cardType: 'portrait',
    accentTheme: 'light',
    coverTitle: '[YOUR NAME]',
    coverSubtitle: 'BASED IN [CITY]',
    coverImage: '/images/portrait.jpg',
    drawerContent: {
      heading: 'About [Your Name]',
      role: '[Your Role]',
      year: '2026',
      summary: 'Write your bio here—background, current focus, and what kind of collaborations you are looking for.',
      highlights: ['Available for select freelance & full-time roles', 'Contact: you@example.com'],
      tags: ['About', 'Contact', 'Resume'],
      liveUrl: 'mailto:you@example.com',
    },
  },
  {
    id: 'card-04',
    label: 'PROJECT 02',
    cardType: 'project',
    accentTheme: 'light',
    coverTitle: 'PROJECT TWO',
    coverSubtitle: '02 / CASE STUDY',
    coverImage: '/images/project-02.jpg',
    drawerContent: {
      heading: 'Project Two Title',
      role: 'Creative Technologist',
      year: '2025',
      summary: 'Replace with a concise overview of your second featured project.',
      highlights: ['Highlight 1', 'Highlight 2'],
      tags: ['Three.js', 'TypeScript', 'Design'],
      liveUrl: 'https://example.com',
    },
  },
  {
    id: 'card-05',
    label: 'PROJECT 03',
    cardType: 'project',
    accentTheme: 'monochrome',
    coverTitle: 'PROJECT THREE',
    coverSubtitle: '03 / ARCHIVE',
    coverImage: '/images/project-03.jpg',
    drawerContent: {
      heading: 'Project Three Title',
      role: 'Multimedia Designer',
      year: '2025',
      summary: 'Replace with a concise overview of your third featured project.',
      highlights: ['Highlight 1', 'Highlight 2'],
      tags: ['Motion', 'Editorial', 'Web'],
      liveUrl: 'https://example.com',
    },
  },
];
```

---

## 3. Verification Checklist for Antigravity Preview

Once Antigravity finishes generating the app, verify these 5 details in the live preview:
1. **Zero Page Scroll on Desktop:** The header, red pillar, `PORTFOLIO` wave, and fanned cards all fit cleanly inside `100dvh` without vertical scrollbars.
2. **Legible Stroke Wave:** The hollow `PORTFOLIO` trails oscillate smoothly behind the solid black letters without obscuring readability.
3. **Snap-to-Center Card Physics:** Clicking any tilted side card smoothly rotates it to `0deg` upright while fanning neighboring cards outward.
4. **Two-Step Card Activation:** Clicking an inactive card focuses it; clicking the centered active card opens the detail drawer.
5. **Mobile Fallback:** Resizing below `768px` switches the card arc into a clean horizontal swipeable deck.