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
  assets/                      portrait photo
  style.css                    design tokens and shared classes
  App.vue                      page layout
  components/
    SiteHero.vue               fixed header, blueprint hero, about me
    SummaryTile.vue            coloured tile card used in Employment and Projects
    SocialLinks.vue            round email / GitHub / LinkedIn icons
    EmploymentSection.vue      work history as tiles
    ProjectsSection.vue        professional projects as tiles
    AcademicSection.vue        university projects as plain text cards
    SkillOrbit.vue             skills circling the photo in About me
    EducationSection.vue       education
    ContactSection.vue         footer with email and links
```

## Deploying

`npm run build` produces a static `dist/` folder that works on Netlify, Vercel,
GitHub Pages or any static host.
