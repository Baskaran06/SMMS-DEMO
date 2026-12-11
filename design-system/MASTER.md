# Design System v2 — Shri Maruthi Matriculation Higher Secondary School

Crafted by combining **UI/UX Pro Max**, **Vibe-Coding 3D Web** (`520dvh` pinned sticky scroll theater + RAF exponential damping + curved SVG sweeps), **Free 3D Shaders FX** (custom GLSL liquid-aurora atmospheric backdrop), **Typography Font Craft** (`Fraunces` + `Oswald` + `Plus Jakarta Sans` + `JetBrains Mono` with `tabular-nums`), and **Modern Web Guidance** (`<dialog closedby="any">`, accessible `role="tablist"`, `prefers-reduced-motion`, Pause/Resume control).

---

## 1. Authentic Campus Color System (Derived From School Crest & Architecture)
Replacing generic template navy/slate with the real physical colors of **Shri Maruthi Matriculation Higher Secondary School**:
| Token | Hex | Origin & Role |
| :--- | :--- | :--- |
| `--maruthi-cobalt` | `#0C357A` | Entrance gate signboard & institutional crest royal blue; primary brand surface & active ink |
| `--maruthi-midnight` | `#061A3D` | Deep institutional chapter surface & footer |
| `--maruthi-saffron` | `#E5A11A` | Campus three-story academic facade & SMMS bus fleet marigold-gold (highlights, borders, dark-mode accents) |
| `--maruthi-saffron-ink` | `#9E6600` | High-contrast heritage gold ink on light ivory surfaces (`>= 4.5:1` WCAG AA) |
| `--maruthi-ivory` | `#FAF6EE` | Sunlit courtyard parchment page canvas |
| `--maruthi-sand` | `#F1E9D8` | Tonal architectural limestone chapter surface |
| `--maruthi-leaf` | `#166534` | Courtyard neem/palm & campus parapet green accent |
| `--ink-primary` | `#0D1B33` | Deep blue-black primary editorial copy |
| `--ink-muted` | `#44536B` | Secondary captions & labels |

## 2. Editorial Typography Pairing
- **Display Serif:** `Fraunces` (600, 700, 600 italic) — narrative headlines with `text-wrap: balance`.
- **Condensed Tracked Eyebrows & Chapter Numbers:** `Oswald` (500, 700) — uppercase architectural markers (`EST. 1990`, `01`–`05`).
- **Body & Navigation:** `Plus Jakarta Sans` (400, 500, 600, 700).
- **Numerals, Codes & Timings:** `JetBrains Mono` (`tabular-nums`).

## 3. Motion & Choreography Architecture
- **WebGL GLSL Shader Backdrop (`CampusShaderBackdrop`):** Single fullscreen `PlaneGeometry(2,2)` quad running layered trigonometric domain-warped aurora (`#0C357A` & `#E5A11A`) with film grain and clamped `delta` (`Math.min(delta, 0.05)`). Automatically falls back to static gradient when `prefers-reduced-motion: reduce` or user clicks **Pause Motion**.
- **520dvh Sticky Scroll Theater (`CampusScrollTheater`):** Single pinned `100dvh` stage driven by `requestAnimationFrame` exponential damping (`1 - Math.pow(1 - 0.1, dt / 16.6667)`), curved SVG full-bleed sweeps, 3D perspective crossfades (`perspective(1100px) rotateX/rotateY`), clickable `01`–`05` progress rail, and non-overlapping copy envelopes.
- **Tactile Image Masking & Tilt Reveals:** `clip-path` curtain wipes (`Reveal`), subtle 3D pointer-tilt frames, and clean scale-within-overflow framing across all 13 pages.
