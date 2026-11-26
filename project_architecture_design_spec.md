# Project Architecture & Design Specification
**Style:** Swiss-Grid Neo-Brutalist Kinetic Portfolio  
**Target Environment:** React + TypeScript + Vite (Antigravity Workspace)

---

## 1. Visual & Design Tokens

### Color System
| Token | Hex Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#E5E5E5` | Primary matte cool-grey viewport background |
| `--ink-primary` | `#0A0A0A` | Primary typography, borders, active indicators |
| `--accent-vermilion` | `#EB4A36` | Center vertical structural pillar, emblem card surface |
| `--card-surface` | `#FAFAFA` | Off-white playing card surfaces |
| `--card-border` | `rgba(10, 10, 10, 0.08)` | Subtle hairline definition on cards |

### Typography Scale
* **Hero Wordmark (`PORTFOLIO`):** `Archivo Black` (italic / `skewX(-8deg)`), `clamp(4.5rem, 12vw, 11rem)`, `line-height: 0.9`, `letter-spacing: -0.03em`.
* **Editorial Micro-Labels:** `Space Grotesk` (or `Inter`), `11px–12px`, `font-weight: 500`, `text-transform: uppercase`, `letter-spacing: 0.18em`.
* **Drawer / Case Study Body:** `Space Grotesk`, `15px–16px`, `line-height: 1.6`.

---

## 2. Spatial & Layer Hierarchy (Z-Index Stack)

1. **`z-0` — Background Canvas (`#E5E5E5`):** Locked to `100dvh` (`overflow: hidden` on desktop viewports `>= 768px`).
2. **`z-1` — Center Vermilion Pillar:** Full-height vertical rectangle (`width: clamp(220px, 22vw, 300px)`), horizontally centered (`left: 50%; transform: translateX(-50%)`).
3. **`z-2` — Swiss Registration Marks & Ambient Ring:**
   * Top 3-column header (`WELCOME TO MY` | `[YOUR_NAME]` | `[YOUR_ROLE]`).
   * Subtle `12px` `+` crosshairs pinned to left/right mid-margins.
   * Faint rotating circular SVG text ring (`24s linear infinite`) anchored behind the bottom card deck.
4. **`z-5` — Kinetic Wordmark Stack:**
   * `3` hollow-stroke duplicate layers (`color: transparent; -webkit-text-stroke: 1.2px #0A0A0A; aria-hidden="true"`).
   * `1` solid foreground `<h1>` (`color: #0A0A0A`).
5. **`z-10` to `z-20` — Interactive Fanned Card Deck:**
   * Anchored at bottom-center (`bottom: -24px`), overlapping the lower third of the viewport.
   * Active indicator (`▲ {CARD_LABEL}`) centered directly below the active card.
6. **`z-30` — Edge Navigation Controls:**
   * Minimalist `◀` and `▶` buttons pinned vertically at mid-viewport on far left/right edges.
7. **`z-50` — Project / About Slide-Over Drawer:**
   * Triggered only when clicking the **already-active** center card.

---

## 3. Motion & Interaction Mechanics

### Kinetic Wordmark Wave (`requestAnimationFrame`)
* Drive the 3 hollow duplicates with staggered sine-wave phases:
  * `offsetX = Math.sin(time * speed + layerIndex * 0.85) * 12` (max `12px`)
  * `offsetY = Math.cos(time * speed + layerIndex * 0.85) * 8` (max `8px`)
* **Accessibility:** Disable wave loop and snap layers to `0px` offset when `prefers-reduced-motion: reduce` is active.

### Fanned Card Deck Math
Given `offset = cardIndex - activeIndex`:
* **Active Card (`offset === 0`):**
  * `transform: translateX(0px) translateY(-28px) rotate(0deg) scale(1.04)`
  * `z-index: 20`
* **Inactive Cards (`offset !== 0`):**
  * `transform: translateX(${offset * 115}px) translateY(${Math.abs(offset) * 16}px) rotate(${offset * 8}deg) scale(1)`
  * `z-index: ${10 - Math.abs(offset)}`
* **Transition Curve:** `transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)`

### Input Methods
* **Click Inactive Card:** Sets `activeIndex = cardIndex` (rotates card into center).
* **Click Active Card:** Opens the corresponding case study / profile drawer.
* **Keyboard:** `ArrowLeft` / `ArrowRight` cycles `activeIndex`; `Escape` closes active drawer.
* **Wheel / Trackpad:** Debounced horizontal or vertical scroll cycles cards smoothly.
* **Mobile (`< 768px`):** Switches fanned arc to a horizontal `scroll-snap-type: x mandatory` carousel.