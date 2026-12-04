# Gaurav Shakya — portfolio

A single-page portfolio built with Vue 3, TypeScript and Vite.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the built site
```

## Editing content

All text lives in `src/data/profile.ts`, typed by the `Profile` interface.
Add a project, job or skill there; the components pick it up automatically.

## Structure

```
src/
  data/profile.ts              content and types
  style.css                    palette, type scale, shared styles
  App.vue                      page layout
  components/
    SiteHero.vue               nav, name, intro
    MarigoldGarland.vue        the animated garland in the hero
    ProjectsSection.vue        professional and university projects
    TimelineSection.vue        work and education timeline
    SkillsSection.vue          skills
    ContactSection.vue         email, links, footer
```

## Deploying

`npm run build` produces a static `dist/` folder that works on Netlify, Vercel,
GitHub Pages or any static host.
