# DESIGN BRIEF: VANGUARD PULSE
**Editorial Campus Event Platform — Vanguard Institute of Technology, Bengaluru**

---

## 1. CONCEPT & VOICE
**Vanguard Pulse** is built like an independent campus broadsheet collided with a risograph print shop. Instead of sterile SaaS dashboards, every section treats campus life—36-hour hackathons, floodlight futsal, midnight acoustic sessions, and street plays—like headlining print editions.

**Editorial Voice:** Sharp, wry, grounded in real engineering-campus culture (canteen chai, OAT stairs, 2 AM lab sprints, attendance cutoffs)—confident and helpful without corporate fluff or forced slang.

---

## 2. COLOR PALETTE

### Light Mode ("Raw Newsprint & Vermilion Ink")
- **Base Canvas:** `#F4EFE6` (Warm unbleached paper)
- **Secondary Surface:** `#EAE3D2` (Kraft board / folded broadsheet)
- **Elevated Paper:** `#FAF7F0` (Crisp editorial sheet)
- **Primary Ink:** `#121110` (Carbon letterpress black)
- **Muted Ink:** `#57524A` (Charcoal slate for captions & body)
- **Primary Accent:** `#FF3B00` (Electric Vermilion — CTAs, live flags, headline highlights)
- **Secondary Accent:** `#2B5C46` (Deep Campus Forest — verified badges, free entry, open slots)
- **Stamp Accent:** `#E5B80B` / `#FFE600` (Ticket stub highlight, flagship seal — used sparingly)
- **Borders & Shadows:** Sharp `2px` solid `#121110` rules with hard `4px 4px 0 #121110` offset drop shadows. Zero blurred shadows or glassmorphism.

### Dark Mode ("Midnight Print Workshop")
- **Base Canvas:** `#11100E` (Deep charcoal inkstone)
- **Secondary Surface:** `#1B1916` (Dark press bed)
- **Elevated Paper:** `#23201C` (Warm dark card surface)
- **Primary Ink:** `#F2ECE1` (Warm bone white)
- **Muted Ink:** `#9E978B` (Warm ash grey)
- **Primary Accent:** `#FF4D1A` (Luminous vermilion for AA contrast on `#11100E`)
- **Secondary Accent:** `#4EA87E` (Muted sage mint)
- **Borders & Shadows:** `2px` solid `#F2ECE1` / `#3D3832` crisp dividers with hard offset shadows.

---

## 3. TYPOGRAPHY HIERARCHY
- **Display (`Bricolage Grotesque`):** Tightly tracked (`-0.03em`), high-impact heavy weights (700–800) for mastheads, section titles, and poster artwork.
- **Serif Contrast (`Instrument Serif`):** Regular and italic styles paired inline with display type for editorial nuance (*"The Autumn Lineup"*, *"Live from the Quad"*).
- **Metadata & UI (`JetBrains Mono`):** Dates, venue codes (`AUD-A1`, `OAT-01`), seat counters, prices, ticket stubs, and filter badges.
- **Body (`DM Sans`):** Readable, neutral sans-serif for event descriptions, schedules, rules, and forms.

---

## 4. LAYOUT & VISUAL MOTIFS
- **Varied Section Architecture:** No two consecutive sections share the same grid. We mix an asymmetric broadsheet hero, continuous ticker strip, split-column live dispatch, 12-column editorial magazine grid, horizontal-scroll coming-up deck, ruled index list, and hard-framed directory strips.
- **Dynamic SVG Poster Engine:** Every event generates a unique, cohesive risograph/Swiss-poster SVG composition (8 distinct geometric archetypes: Bauhaus blocks, concentric waves, diagonal stencil, Swiss matrix, constructivist rays, topographic rings, split monolith, halftone field). Zero broken external stock photos.
- **Ticket Stubs & Perforations:** Registration passes use dashed perforation dividers, semicircular side cutouts, deterministic vector QR matrices, and downloadable PNG pass rendering.
- **Texture:** Subtle inline SVG noise grain overlay across the paper background.

---

## 5. MOTION PRINCIPLES
- **Tactile & Crisp:** Fast cubic-bezier snaps (`0.18s–0.35s`) mimicking mechanical switches and paper stamps.
- **Purposeful:** Staggered scroll reveals (`viewport={{ once: true }}`), smooth route transitions, layout-animated discovery filters, magnetic desktop button hover, animated stat counters, and a custom desktop cursor dot/ring.
- **Accessible:** Global `MotionConfig reducedMotion="user"` and CSS `prefers-reduced-motion` fallbacks disable non-essential motion automatically.
