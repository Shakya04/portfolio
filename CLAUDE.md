# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev        # Vite dev server at http://localhost:5173
npm run build      # vue-tsc -b (type-check) then vite build -> dist/
npm run typecheck  # vue-tsc --noEmit, no build output
npm run preview    # serve the built dist/
```

There is no test suite or linter. `npm run typecheck` is the main correctness check. Strict TS with `noUnusedLocals`/`noUnusedParameters` is on, so unused imports or props fail the build.

## Architecture

A static single-page portfolio (Vue 3 `<script setup>` + TypeScript + Vite). There is no router, no state store and no backend.

- **Content is data-driven.** All copy lives in `src/data/profile.ts`, which exports the `Profile` interface (plus `Project`, `TimelineEntry`, `Link`) and a single `profile` object. To change content, edit that object. To add a new kind of content, extend the interfaces there first.
- **`App.vue` is the only consumer of `profile`.** It slices the object and passes pieces down as typed props. Section components import only *types* from `profile.ts`, never the data. Keep it that way: new sections should take props.
- **Section components** (`src/components/*Section.vue`, `SiteHero.vue`) each render one page section with scoped styles, in the order blueprint hero → About me → Employment → Projects → Academic Projects → Education → footer. `SiteHero.vue` owns the fixed header (inline nav on desktop; at 960px and below a full-screen menu that toggles `nav-open` on `<body>` to lock scrolling, closed by Escape), the hero and the About me section (`#about`), where `SkillOrbit.vue` circles `profile.skills` around the photo. Skill icons are keyed by name in `src/data/skillIcons.ts` with their brand colours, which are the same in both themes; a skill without one shows its first letter. Employment and Academic Projects render `SummaryTile.vue` cards inside a global `.tile-row` grid; Academic passes `plain` (no colour block, meta line below the excerpt). A tile's colour comes from its `index` prop, rotating through `--tile-1`…`--tile-5`, and the yellow `--tile-5` gets dark text. `ProjectsSection.vue` is a scroll-snap carousel showing one project at a time on a blueprint panel. It slides every `SLIDE_MS`, waits while off screen, hovered, touched or holding keyboard focus, and never slides by itself under `prefers-reduced-motion`.
- **Styling:** the design is modelled on lelandjansen.com: a translucent dark header, a full-height "blueprint" hero drawn entirely in CSS (grid gradients plus construction lines from pseudo-elements on `.blueprint__name`), centred white content, upper-case letter-spaced headings, and tall single-colour tiles. Design tokens live in `src/style.css` `:root` (`--clr-*`, `--blueprint-*`, `--tile-*`, `--ff`, `--max-width`, `--header-h`). Shared classes: `.container`, `.section`, `.section-heading`, `.rule`, `.pill-btn`, `.tile-row`, `.skip-link`, `.visually-hidden`. Use the tokens and don't hard-code colours. Night mode overrides the tokens under `:root[data-theme='dark']`: an inline script in `index.html` sets `data-theme` before first paint (saved choice in `localStorage`, else light) and the toggle in `SiteHero.vue`'s nav changes it. Use `--clr-btn` behind white text and `--clr-ink` for text on surfaces that stay light. The font (Montserrat) loads from Google Fonts in `index.html`. The photo lives in `src/assets/` and is imported, so Vite fingerprints it. The brand icon paths in `SocialLinks.vue` come from Simple Icons (CC0).
- **Accessibility is deliberate:** a skip link targets `#main`, sections use `aria-labelledby`, and the project detail toggles use `aria-expanded`/`aria-controls` with slugified IDs. Preserve these patterns when editing.

## Deploying

`npm run build` produces a static `dist/` that can go on any static host (Netlify, Vercel, GitHub Pages).
