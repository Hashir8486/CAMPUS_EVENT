# Vanguard Pulse — Campus Event Management Platform

An editorial, poster-inspired frontend event management and discovery platform for **Vanguard Institute of Technology (VIT), Bengaluru**. Built with React, Vite, React Router, Tailwind CSS, and Framer Motion — backed entirely by rich mock datasets and `localStorage` persistence.

## Features
- **Editorial Campus Aesthetic:** Warm newsprint palette (`#F4EFE6`), carbon ink rules (`#121110`), vermilion ink (`#D93200`), designed dark mode, `Bricolage Grotesque` + `Instrument Serif` + `JetBrains Mono` + `DM Sans` typography, and subtle SVG paper grain.
- **Dynamic SVG Poster Engine:** Every one of the **28 mock campus events** and **10 archive gallery plates** renders a bespoke vector print composition across 7 geometric archetypes (`swiss-grid`, `concentric-waves`, `diagonal-stencil`, `bauhaus-blocks`, `topographic`, `halftone-split`, `constructivist-rays`).
- **Discovery Engine (`/events`):** Instant search, category/date-window/fee/club/venue filters, multi-mode sorting, and animated **Grid / List / Calendar** view toggles with live seat-availability meters.
- **Event Detail (`/events/:id`):** Poster header, highlights, rules, run-of-show schedule, speakers, prize tiers, interactive SVG architectural campus map, FAQ accordion, `.ics` calendar download, share action, and sticky registration panel.
- **Multi-Step Registration & QR Ticket Wallet:** Validated attendee & dynamic squad-member flow issuing deterministic QR matrix ticket stubs downloadable directly as crisp `.png` images rendered on HTML5 `<canvas>`.
- **Student Dashboard (`/dashboard`):** Upcoming passes, saved bookmarks, past attendance archive, Ticket Wallet, campus streak counter, and unlocked badges.
- **Club Organizer Studio (`/organizer`):** Mock club lead sign-in, live SVG poster event creator/editor/deleter, searchable registration ledger with `.csv` export, gate ticket ID scanner, and SVG analytics charts.
- **Clubs, Month Calendar, About, Contact, Masonry Gallery & Custom 404.**

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
