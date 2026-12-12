# Gaurav Shakya — portfolio

A single-page portfolio built with Vue 3, TypeScript and Vite.

## Run it

Needs Node 20 (see `.nvmrc`; `nvm use` picks it up).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then builds to dist/
npm run preview   # serves the built site
npm run typecheck # type-checks without building
```

## Editing content

All text lives in `src/data/profile.ts`, typed by the `Profile` interface.
Add a project, job or skill there; the components pick it up automatically.

Skill icons and their brand colours live in `src/data/skillIcons.ts`, keyed by
skill name. A skill
without an icon shows its first letter.

## Light and night mode

The site opens in light mode. The toggle in the menu switches to night mode and
saves the choice in `localStorage`. A small inline script in `index.html` applies
it before first paint, and the night colours are the
`:root[data-theme='dark']` tokens in `src/style.css`.

## Structure

```
src/
  data/profile.ts              content and types
  data/skillIcons.ts           skill icons, keyed by name
  assets/                      portrait photo, company logos, project screenshots
  style.css                    design tokens and shared classes
  App.vue                      page layout
  components/
    SiteHero.vue               fixed header, theme toggle, blueprint hero, about me
    SummaryTile.vue            tile card used in Employment and Academic Projects
    SocialLinks.vue            round email and social profile icons
    EmploymentSection.vue      work history as tiles
    ProjectsSection.vue        professional projects as an auto-sliding showcase
    AcademicSection.vue        university projects as plain tiles
    SkillOrbit.vue             skills circling the photo in About me
    EducationSection.vue       education
    ContactSection.vue         footer with email and links
```

## Deploying

`npm run build` produces a static `dist/` folder that works on Netlify, Vercel,
GitHub Pages or any static host.
