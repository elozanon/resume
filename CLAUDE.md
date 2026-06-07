# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev -- --port 3002   # Run dev server (port 3000 is taken by another local project)
npm run build                 # Production build + type-check
npm start                     # Serve production build
```

## Architecture

Single-page Next.js 15 App Router portfolio. `src/app/page.tsx` is a server component that composes all sections in order. Every section component is a **client component** (`"use client"`) because they use Framer Motion's `useInView` for scroll-triggered animations.

**Data lives in the components** — there is no separate data layer or CMS. All CV content (experience bullets, capabilities, awards, education) is declared as `const` arrays at the top of each component file.

**Animation pattern** used everywhere: `useInView(ref, { once: true, margin: '-80px' })` + `motion.div` with `initial/animate` toggled by `inView`. The `Hero.tsx` is the exception — it animates on mount via `staggerChildren` variants.

**Color system** (no Tailwind custom tokens — raw hex strings inline):
- Background: `#0a0a0a`, surface cards: `#111`, borders: `#1f1f1f`
- Accent blue: Tailwind `blue-*`, accent violet: `violet-*`
- Financial metrics: `amber-400` — used consistently for any dollar/percentage figures

**Port conflict note**: Zyra (another local project) runs on port 3000. Always use `--port 3002` or another free port when running this portfolio locally.
