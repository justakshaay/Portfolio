
# ARCHITECTURE — AKSHAY KUMAR PORTFOLIO

## 1. PROJECT OVERVIEW

Build a Swiss-grid neo-brutalist, single-screen developer portfolio for Akshay Kumar.

The experience should feel like an experimental Swiss editorial publication combined with a premium creative developer portfolio.

The portfolio must prioritize:
- Oversized kinetic PORTFOLIO typography.
- Central vermilion architectural pillar.
- Interactive six-card fanned project deck.
- Slide-over project detail drawer.
- Minimal three-column editorial header.
- Swiss-style crosshair markers.
- Faint rotating circular typography.
- Responsive mobile horizontal snap-scroll experience.

This is NOT a conventional scrolling developer portfolio.

## 2. VERIFIED PROFILE INFORMATION

Name: Akshay Kumar
GitHub username: justakshaay
Location: Delhi, India
LinkedIn headline: B.Tech CSE (AI & ML) Student
Professional role: AI/ML Developer
Institution: Delhi Technical Campus
Degree: B.Tech CSE (AI & ML)
Public email: akshaykkumar2006@gmail.com

Public profiles:

GitHub:
https://github.com/justakshaay

LinkedIn:
https://www.linkedin.com/in/akshay-kumar-2472b6381/

Instagram:
https://www.instagram.com/justakshaay

Email:
mailto:akshaykkumar2006@gmail.com

The LinkedIn About section was not supplied. Use the original portfolio biography in portfolioData.ts, not a fabricated LinkedIn quotation.

Do not invent:
- Employment history.
- Internships.
- College achievements.
- CGPA.
- Certifications.
- Awards.
- Project metrics.
- Additional social accounts.

## 3. TECHNOLOGY ARCHITECTURE

Core:
- React
- TypeScript
- Vite
- HTML5
- CSS3

Animation:
- requestAnimationFrame
- CSS transforms
- CSS transitions
- prefers-reduced-motion

No animation library is required.

No UI component library is required.

Portfolio content must come from:

src/data/portfolioData.ts

Use strongly typed data and reusable React components.

## 4. DESIGN TOKENS

### Colors

--canvas: #E5E5E5;
--ink: #0A0A0A;
--accent: #EB4A36;
--surface: #FAFAFA;
--muted-ink: rgba(10,10,10,0.55);
--card-border: rgba(10,10,10,0.08);

### Typography

Display:
Archivo Black
Weight: 400
Style: italic / oblique

Editorial:
Space Grotesk
Weights: 400, 500, 600, 700

Micro-labels:
- Uppercase
- Letter spacing: 0.18em
- Font size: 11px–12px
- Font weight: 500–600

Import both fonts through Google Fonts.

### Cards

Background: #FAFAFA
Border: 1px solid rgba(10,10,10,0.08)
Radius: 18px
Text: #0A0A0A

Avoid excessive shadows.

Use restrained depth.

## 5. SPATIAL COMPOSITION

### Main viewport

Desktop:
- Width: 100vw
- Height: 100dvh
- Min-height: 600px
- Overflow: hidden

The application must occupy the entire viewport.

The body must not introduce scrollbars on desktop.

Use a position: relative main canvas.

### Header

Three-column CSS grid:

grid-template-columns: 1fr 1fr 1fr;

Left:
WELCOME TO MY

Center:
AKSHAY KUMAR

Right:
B.TECH CSE (AI & ML) STUDENT

The professional role is AI/ML Developer and should appear in the ABOUT ME card and drawer.

Alignment:
- Left: start
- Center: center
- Right: end

Header padding:
28px–40px horizontally.

Ensure the right column never overlaps the central name.

Use Space Grotesk.

### Central Pillar

Create a full-height vertical accent pillar.

Properties:

position: absolute;
left: 50%;
top: 50%;
transform: translate(-50%, -50%);
height: 100%;
width: clamp(220px, 22vw, 300px);
background: #EB4A36;
z-index: 1;
pointer-events: none;

The pillar must remain behind the main wordmark.

### Crosshair Markers

Create two Swiss-style plus markers.

Left:
- Near left mid-margin.
- Vertically centered.

Right:
- Near right mid-margin.
- Vertically centered.

Use thin black strokes.

Decorative markers must not capture pointer events.

### Edge Navigation

Previous:
◀

Next:
▶

Place on the left and right viewport edges.

Requirements:
- Minimum 44px hit area.
- Accessible button labels.
- Subtle hover state.
- Keyboard support.
- Navigation updates activeIndex.
- Disable navigation when no previous/next card exists.

### Circular Text Ring

Place a faint circular typographic ring behind the bottom deck.

Requirements:
- Circular text arrangement.
- Low opacity.
- Slow continuous rotation.
- Transform origin at center.
- Pointer events disabled.
- Must not compete with project cards.

Use SVG textPath or CSS rotation.

Suggested duration: 35–45 seconds.

Respect prefers-reduced-motion.

## 6. KINETIC HERO WORDMARK

Main text:

PORTFOLIO

The hero must contain:
- One solid foreground h1.
- Three hollow duplicate layers.
- All duplicates aria-hidden="true".

Foreground:

color: #0A0A0A;

Duplicates:

-webkit-text-stroke: 1.2px #0A0A0A;
color: transparent;

All layers:
- Same font family.
- Same font size.
- Same alignment.
- Same letter spacing.
- Absolute positioning inside hero container.

Use Archivo Black italic.

### Layering

z-index:

1. Pillar: 1
2. Hollow duplicate layers: 2
3. Solid foreground wordmark: 3
4. Header and controls: 5
5. Drawer: 100

Hero must be centered horizontally and vertically.

Font sizing:

font-size: clamp(3.5rem, 10.5vw, 10rem);

Prevent horizontal overflow.

### Wave Mathematics

Use requestAnimationFrame.

Let:

t = elapsedTime in seconds

For duplicate layer i:

phase = t * frequency - i * phaseOffset

x = sin(phase) * 12

y = cos(phase * 0.85) * 8

Constraints:
- Maximum horizontal displacement: 12px.
- Maximum vertical displacement: 8px.
- Foreground remains stationary.
- Three duplicate layers use different phases.

Suggested phase offsets:

0.55
1.10
1.65

Apply:

transform: translate3d(x, y, 0);

Use the RAF timestamp.

Requirements:
- Start animation on mount.
- Cancel RAF on unmount.
- Never create multiple RAF loops.
- Do not update React state every frame.
- Use refs to update transforms directly.
- Pause or reduce animation when page is hidden if practical.

### Reduced Motion

When prefers-reduced-motion: reduce:
- Do not start wave animation.
- Set duplicates to static positions.
- Disable rotating text.
- Remove unnecessary transitions.

## 7. SIX-CARD FAN DECK

Exactly six cards.

Order:

01 ABOUT ME
02 BRAND MARK
03 NAVIS
04 PASSFORGE
05 TUBEVAULT
06 CONTACT

Data comes from portfolioData.ts.

### Desktop Fan Mathematics

Let:

i = card index
a = activeIndex

offset = i - a

rotation = offset * 8 degrees

verticalOffset = abs(offset) * 16 pixels

Apply:

transform:
translateY(verticalOffset)
rotate(rotation)

The active card:
- offset = 0.
- Rotation = 0 degrees.
- Vertical offset = 0.
- Highest visual elevation.
- Highest z-index.

Inactive cards:
- Spread evenly around the active card.
- Remain partially visible.
- Must not excessively obscure active card content.

Suggested dimensions:

width: clamp(170px, 18vw, 230px);
height: clamp(210px, 25vh, 290px);

Cards use absolute positioning inside a relative deck container.

Calculate z-index based on distance from activeIndex.

Active card must always be rendered above neighboring cards.

### Card Interaction

Inactive card click:
- Update activeIndex.
- Keep drawer closed.

Active card click:
- Open detail drawer.

Card labels:
- Concise uppercase editorial labels.
- Include index, e.g. 01 / 06.
- Use subtle decorative geometry or typography.

Below deck:

▲ {activeCard.label}

Use Space Grotesk.
Uppercase.
11px–12px.
0.18em letter spacing.

### Keyboard Interaction

ArrowLeft:
Previous card.

ArrowRight:
Next card.

Enter:
Open selected card.

Escape:
Close drawer.

Do not intercept arrow keys inside inputs or textareas.

## 8. SLIDE-OVER DETAIL DRAWER

The drawer displays the currently active card.

Desktop:

position: fixed;
right: 0;
top: 0;
height: 100dvh;
width: min(480px, 45vw);
background: #FAFAFA;
z-index: 100;

Opening:
translateX(100%) to translateX(0).

Closing:
translateX(100%).

Use a 350–450ms transition.

Drawer content:
1. Card index.
2. Category.
3. Title.
4. Subtitle.
5. Full description.
6. Background/context.
7. Highlights.
8. Technologies.
9. Project links.
10. Close button.

Render only fields available in the data.

Links:
- Open external destinations in a new tab.
- Use rel="noopener noreferrer".
- Email links use mailto:.
- Provide accessible link text.

Accessibility:
- Appropriate dialog semantics.
- aria-modal="true".
- Close on Escape.
- Close on backdrop click.
- Lock background interaction.
- Manage focus when opening and closing.
- Return focus to triggering card.
- Provide visible keyboard focus styles.

## 9. ABOUT ME CARD

Display:

Akshay Kumar
AI/ML Developer
B.Tech CSE (AI & ML)
Delhi Technical Campus

Use the original portfolio biography from portfolioData.ts.

Do not pretend the text is copied from LinkedIn.

## 10. BRAND MARK CARD

Create a typographic personal identity around AK.

This is a proposed portfolio visual concept.

It is not an existing verified official logo.

Design:
- Bold AK initials.
- Minimal geometry.
- Swiss editorial influence.
- Vermilion accent.
- Matte grey canvas.
- Black typography.

## 11. PROJECT CARDS

### NAVIS

Networked Adaptive Visual Intelligent Space Navigation.

Description:
Autonomous planetary rover navigation and satellite coordination simulation for GPS-denied environments.

Technologies:
- Python
- FastAPI
- React
- TypeScript
- Vite
- Three.js
- React Three Fiber
- Tailwind CSS
- WebSockets
- Uvicorn

Links:

https://navis-networked-adaptive-visual-int.vercel.app/

https://github.com/justakshaay/NAVIS-Networked-Adaptive-Visual-Intelligent-Space-Navigation-Sounds-like-a-real-aerospace-system

### PASSFORGE

Python password strength checker.

Technologies:
- Python
- string
- getpass

Repository:

https://github.com/justakshaay/PassForge

### TUBEVAULT

Local Flask starter application for authorized video/audio downloads.

Technologies:
- Python
- Flask
- HTML5
- CSS3
- JavaScript
- yt-dlp

Repository:

https://github.com/justakshaay/TubeVault

Do not claim a live deployment.

## 12. CONTACT CARD

Display:

Let's Connect.

Email:
akshaykkumar2006@gmail.com

GitHub:
https://github.com/justakshaay

LinkedIn:
https://www.linkedin.com/in/akshay-kumar-2472b6381/

Instagram:
https://www.instagram.com/justakshaay

Use only these known public destinations.

## 13. RESPONSIVE ARCHITECTURE

### Desktop: 768px and above

- Single-screen layout.
- Full-height pillar.
- Centered hero.
- Fanned six-card deck.
- Slide-over drawer.
- overflow: hidden.

### Mobile: below 768px

Do not compress desktop fan.

Switch to horizontal snap-scroll cards.

Requirements:
- Horizontal card track.
- scroll-snap-type: x mandatory.
- Each card uses scroll-snap-align: center.
- Touch-friendly controls.
- No overlapping cards.
- Drawer becomes bottom sheet or full-screen panel.
- Header becomes compact.
- Hero font scales down.
- Pillar becomes narrower.

Mobile must work at 320px.

Use overflow-x: auto for card track.

Desktop overflow:hidden must not prevent mobile scrolling.

## 14. PERFORMANCE

- Avoid unnecessary React re-renders.
- Keep animation outside React render cycles.
- Use CSS transforms rather than layout properties.
- Use will-change only on animated elements.
- Clean up animation frames and listeners.
- Avoid unnecessary dependencies.
- Avoid large background videos.

## 15. VISUAL QUALITY

Communicate:
- Precision.
- Confidence.
- Technical creativity.
- Swiss editorial structure.
- Experimental typography.

Avoid:
- Generic gradient backgrounds.
- Glassmorphism.
- Excessive rounded UI.
- Random floating elements.
- Excessive shadows.
- Unnecessary icons.
- Generic template aesthetics.

The vermilion pillar and kinetic typography are the main visual identity.

## 16. DEFINITION OF DONE

- Desktop occupies one viewport.
- No desktop document scrolling.
- All six cards render from typed data.
- Card fan math works.
- Inactive card click changes active selection.
- Active card click opens correct drawer.
- Drawer displays complete available information.
- Edge arrows work.
- Keyboard navigation works.
- Escape closes drawer.
- Animation respects reduced motion.
- Mobile horizontal snap-scroll works.
- All external links work.
- No fake information is displayed.
- No TypeScript errors remain.
