
# ANTIGRAVITY AGENT INSTRUCTIONS

## MISSION

Build a complete, polished, production-ready portfolio for Akshay Kumar.

Follow ARCHITECTURE.md precisely.

This is a design-led implementation.

Do not replace the requested design with a generic developer portfolio template.

Do not generate random UI components before understanding the architecture.

First inspect the workspace, then implement the application in a controlled sequence.

---

## PHASE 1 — INSPECT THE WORKSPACE

1. Inspect the existing workspace.
2. Identify the framework and package manager.
3. Inspect package.json.
4. Inspect existing source files.
5. Preserve working project configuration.
6. Do not delete useful existing components.
7. If the workspace is empty, initialize React + TypeScript + Vite.

Do not assume the workspace is empty.

---

## PHASE 2 — REQUIRED FOLDER STRUCTURE

Use this structure:

src/
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── KineticWordmark.tsx
│   ├── CentralPillar.tsx
│   ├── CrosshairMarkers.tsx
│   ├── NavigationArrows.tsx
│   ├── OrbitRing.tsx
│   ├── CardDeck.tsx
│   ├── ProjectCard.tsx
│   ├── ActiveCardIndicator.tsx
│   └── ProjectDrawer.tsx
│
├── data/
│   └── portfolioData.ts
│
├── hooks/
│   ├── useKineticWave.ts
│   └── useKeyboardNavigation.ts
│
├── styles/
│   ├── global.css
│   ├── variables.css
│   ├── layout.css
│   ├── hero.css
│   ├── cards.css
│   ├── drawer.css
│   └── responsive.css
│
├── App.tsx
└── main.tsx

Root:
- ARCHITECTURE.md
- AGENT_INSTRUCTIONS.md
- package.json
- index.html
- tsconfig.json
- vite.config.ts

You may adapt the structure to the existing workspace, but maintain separation of concerns.

---

## PHASE 3 — DATA FIRST

Read:

src/data/portfolioData.ts

Use all six supplied entries.

The confirmed profile information is:

Name: Akshay Kumar
Headline: B.Tech CSE (AI & ML) Student
Professional role: AI/ML Developer
Institution: Delhi Technical Campus
Degree: B.Tech CSE (AI & ML)
Location: Delhi, India
Public email: akshaykkumar2006@gmail.com

GitHub:
https://github.com/justakshaay

LinkedIn:
https://www.linkedin.com/in/akshay-kumar-2472b6381/

Instagram:
https://www.instagram.com/justakshaay

Do not invent:
- Employment history.
- College achievements.
- CGPA.
- Certifications.
- Awards.
- Project metrics.
- Additional social accounts.

Use portfolioProfile as the single source of truth for personal details.

Do not hardcode project content inside React components.

---

## PHASE 4 — DESIGN SYSTEM

Implement the exact CSS variables:

:root {
  --canvas: #E5E5E5;
  --ink: #0A0A0A;
  --accent: #EB4A36;
  --surface: #FAFAFA;
  --muted-ink: rgba(10, 10, 10, 0.55);
  --card-border: rgba(10, 10, 10, 0.08);
}

Typography:
- Archivo Black italic for PORTFOLIO.
- Space Grotesk for editorial labels and body text.

Load fonts efficiently.

Do not substitute the specified palette.

Do not introduce gradients.

---

## PHASE 5 — BUILD THE MAIN COMPOSITION

Implement in this order:

1. Full viewport root.
2. Central accent pillar.
3. Three-column editorial header.
4. Crosshair markers.
5. Edge navigation.
6. Circular rotating text ring.
7. Kinetic hero wordmark.
8. Card deck.
9. Active-card indicator.
10. Project drawer.

Keep the visual hierarchy clean.

The pillar must remain behind the hero.

The deck must remain near the bottom center.

The wordmark must remain the dominant visual element.

---

## PHASE 6 — KINETIC ANIMATION

Implement useKineticWave.

Requirements:

- Use requestAnimationFrame.
- Animate three hollow wordmark duplicates.
- Use a sine/cosine wave.
- Horizontal maximum displacement: 12px.
- Vertical maximum displacement: 8px.
- Use separate phases for each layer.
- Do not update React state every frame.
- Use refs for direct transform updates.
- Cancel RAF on cleanup.
- Respect prefers-reduced-motion.
- Avoid multiple animation loops.

The solid PORTFOLIO text must remain stationary.

---

## PHASE 7 — CARD FAN

Exactly six cards.

Card ordering:

01 ABOUT ME
02 BRAND MARK
03 NAVIS
04 PASSFORGE
05 TUBEVAULT
06 CONTACT

For each card:

offset = index - activeIndex

rotation = offset * 8

verticalOffset = Math.abs(offset) * 16

Apply:

transform:
  translateY(verticalOffset)
  rotate(rotation)

Active card:
- 0deg rotation.
- 0px vertical offset.
- Highest z-index.
- Clear visual emphasis.

Click behavior:

IF clicked card is inactive:
  set activeIndex to clicked index
  keep drawer closed

IF clicked card is active:
  open drawer

Do not make every card open the drawer immediately.

Make activeIndex the single source of truth.

Navigation arrows must update the same state.

---

## PHASE 8 — DRAWER

Create a reusable ProjectDrawer.

Requirements:

- Slide in from right.
- Display selected card data.
- Include close button.
- Close with Escape.
- Close on backdrop click.
- Prevent background interaction.
- Manage keyboard focus.
- Return focus to originating card.
- Provide accessible dialog semantics.

Drawer should contain:

- Index.
- Category.
- Title.
- Subtitle.
- Description.
- Context.
- Highlights.
- Technologies.
- GitHub link.
- Live demo link when available.
- Contact links when appropriate.

Conditionally render optional fields.

Do not show empty buttons or fake URLs.

---

## PHASE 9 — DESKTOP EXPERIENCE

At min-width: 768px:

- height: 100dvh.
- width: 100vw.
- overflow: hidden.
- No vertical page scrolling.
- No horizontal page scrolling.
- Centered pillar and wordmark.
- Bottom-centered fanned deck.

The desktop experience must fit within one screen.

Test at:

- 1024 × 768
- 1280 × 720
- 1440 × 900
- 1920 × 1080

Do not simply hide overflowing content.

Ensure all six cards remain discoverable.

---

## PHASE 10 — MOBILE FALLBACK

At max-width: 767px:

Disable the desktop fan.

Implement horizontal scrollable cards.

CSS requirements:

.card-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: 16px;
}

.project-card {
  flex: 0 0 82vw;
  scroll-snap-align: center;
}

Additional requirements:

- Cards must not overlap.
- Touch scrolling must feel natural.
- Provide visible active-card indicator.
- Update activeIndex when centered card changes.
- Use IntersectionObserver or equivalent controlled scroll calculation.
- Avoid accidental drawer opening while scrolling.
- Maintain keyboard accessibility.

Mobile layout:

- Compact header.
- Smaller central pillar.
- Responsive wordmark.
- Card strip below the hero.
- Bottom sheet or full-screen drawer.
- Minimum 44px interactive controls.

Test:
- 320px.
- 375px.
- 390px.
- 430px.
- Tablet breakpoint near 768px.

Desktop body overflow rules must not prevent horizontal scrolling inside the mobile deck.

---

## PHASE 11 — ACCESSIBILITY

Implement:

- Semantic headings.
- Accessible buttons.
- Accessible drawer.
- Keyboard navigation.
- Visible focus indicators.
- Meaningful link labels.
- aria-hidden on decorative wordmark duplicates.
- Reduced motion.
- Adequate contrast.

Do not use clickable divs without keyboard behavior.

---

## PHASE 12 — VISUAL POLISH

Pay attention to:

- Exact pillar width.
- Wordmark proportions.
- Card overlap.
- Fan rotation.
- Active card elevation.
- Header alignment.
- Drawer spacing.
- Micro-label letter spacing.
- Mobile spacing.

Avoid:

- Generic dashboard appearance.
- Glass effects.
- Purple gradients.
- Unnecessary gradients.
- Excessive shadows.
- Generic stock imagery.
- Random floating icons.
- Overcrowded project cards.

Prefer typography and CSS geometry over decorative images.

---

## PHASE 13 — VERIFICATION CHECKLIST

### Build

[ ] Application starts successfully.
[ ] TypeScript has no errors.
[ ] Production build succeeds.
[ ] No missing imports.
[ ] No console errors.

### Desktop

[ ] 100dvh layout works.
[ ] Body overflow is hidden.
[ ] Three-column header aligns.
[ ] Pillar is centered.
[ ] PORTFOLIO wordmark is centered.
[ ] Three outline layers animate.
[ ] Reduced motion works.
[ ] Crosshairs appear correctly.
[ ] Orbit ring rotates slowly.
[ ] Six-card fan is correctly arranged.
[ ] Active card is elevated.
[ ] Arrow navigation works.

### Interaction

[ ] Clicking inactive card selects it.
[ ] Clicking active card opens drawer.
[ ] Drawer content matches selected card.
[ ] Drawer links work.
[ ] Escape closes drawer.
[ ] Backdrop click closes drawer.
[ ] Keyboard focus is managed.
[ ] Keyboard navigation works.

### Mobile

[ ] Desktop fan is disabled.
[ ] Horizontal snap scrolling works.
[ ] Active card updates.
[ ] No card clipping.
[ ] Drawer becomes bottom sheet/full-screen.
[ ] 320px layout works.
[ ] No accidental horizontal body overflow.

### Content

[ ] ABOUT ME is populated.
[ ] BRAND MARK is populated.
[ ] NAVIS links are correct.
[ ] PASSFORGE links are correct.
[ ] TUBEVAULT links are correct.
[ ] CONTACT links are correct.
[ ] Confirmed email is displayed correctly.
[ ] College and role are displayed correctly.
[ ] No fabricated personal details.

---

## FINAL INSTRUCTION

Do not stop after creating a visually acceptable first screen.

Finish the complete interaction system.

Run the application.

Inspect the result at desktop and mobile sizes.

Fix visual defects, spacing problems, clipping, interaction bugs, and TypeScript errors.

Do not report a feature as completed unless it has actually been implemented and tested.

The final result should look like a carefully art-directed Swiss editorial portfolio, not an ordinary developer template.
