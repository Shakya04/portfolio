<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Profile } from '../data/profile'
import SkillOrbit from './SkillOrbit.vue'
import SocialLinks from './SocialLinks.vue'
import photo from '../assets/me.jpg'

defineProps<{ profile: Profile }>()

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Employment', href: '#employment' },
  { label: 'Projects', href: '#projects' },
  { label: 'Academic', href: '#academic' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const open = ref(false)
watch(open, (v) => document.body.classList.toggle('nav-open', v))

// index.html sets the initial theme before first paint
const night = ref(document.documentElement.dataset.theme === 'dark')

function toggleNight() {
  night.value = !night.value
  const theme = night.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage can be blocked; the choice then lasts until the page is reloaded
  }
}

const header = ref<HTMLElement>()
const toggle = ref<HTMLButtonElement>()

function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape' || !open.value) return
  open.value = false
  toggle.value?.focus()
}

// Tabbing past the last link would land on the page hidden behind the menu
function onFocusOut(e: FocusEvent) {
  const next = e.relatedTarget as Node | null
  if (next && !header.value?.contains(next)) open.value = false
}

// The menu only exists on narrow screens, so don't leave scrolling locked on wide ones
const wide = window.matchMedia('(min-width: 961px)')
const onWide = () => (open.value = false)

onMounted(() => {
  window.addEventListener('keydown', onKey)
  wide.addEventListener('change', onWide)
})
onBeforeUnmount(() => {
  wide.removeEventListener('change', onWide)
  window.removeEventListener('keydown', onKey)
  document.body.classList.remove('nav-open')
})
</script>

<template>
  <header ref="header" class="header" :class="{ 'is-open': open }" @focusout="onFocusOut">
    <a class="site-title" href="#home" @click="open = false">{{ profile.name }}</a>
    <button
      ref="toggle"
      class="nav-toggle"
      type="button"
      :aria-expanded="open"
      aria-controls="site-nav"
      :aria-label="open ? 'Close menu' : 'Open menu'"
      @click="open = !open"
    >
      <span class="hamburger" aria-hidden="true"></span>
    </button>
    <nav id="site-nav" class="nav" aria-label="Main">
      <ul class="nav__list">
        <li v-for="(item, i) in nav" :key="item.href" class="nav__item" :style="{ '--i': i }">
          <a :href="item.href" @click="open = false">{{ item.label }}</a>
        </li>
      </ul>
      <div class="nav__foot">
        <SocialLinks class="nav__social" :email="profile.email" :links="profile.links" light />
        <button class="night-toggle" type="button" :aria-pressed="night" title="Night mode" @click="toggleNight">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <g v-if="night" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </g>
            <path v-else fill="currentColor" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
          </svg>
          <span class="night-toggle__label">Night mode</span>
        </button>
      </div>
    </nav>
  </header>

  <div id="home" class="blueprint">
    <h1 class="blueprint__name"><span>{{ profile.name }}</span></h1>
    <p class="blueprint__role">{{ profile.role }} · {{ profile.location }}</p>
    <a class="blueprint__scroll" href="#about" aria-label="Scroll to about me"></a>
  </div>

  <section id="about" class="about container" aria-labelledby="about-title">
    <h2 id="about-title" class="section-heading about__heading">About me</h2>
    <p class="about__text">Currently {{ profile.current }}</p>
    <SkillOrbit :skills="profile.skills.flatMap((s) => s.items)">
      <img
        class="about__photo"
        :src="photo"
        :alt="`Portrait of ${profile.name}`"
        width="220"
        height="220"
      />
    </SkillOrbit>
    <SocialLinks :email="profile.email" :links="[...profile.links, ...profile.socials]" />
    <a class="pill-btn" :href="`mailto:${profile.email}`">Get in touch</a>
  </section>
</template>

<style scoped>
/* Header: fixed dark translucent bar over the hero */
.header {
  position: fixed;
  inset: 0 0 auto;
  height: var(--header-h);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: 1.5rem;
  color: #fff;
}

/* The blur sits on a pseudo-element: on .header itself it would become the
   containing block of the fixed mobile menu and shrink it to the header's height */
.header::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--clr-header);
  backdrop-filter: blur(6px);
}

.site-title {
  color: inherit;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 600;
  font-size: 1.1rem;
  position: relative;
  z-index: 2;
}

.nav {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.nav__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 2rem;
}

/* Just above the menu breakpoint the links need less space to fit on one line */
@media (max-width: 1100px) {
  .nav__list {
    gap: 1.25rem;
  }
}

.nav__item a {
  color: rgb(255 255 255 / 0.8);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.75rem;
  font-weight: 600;
  transition: color 150ms;
}

.nav__item a:hover {
  color: #fff;
}

.night-toggle {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-right: -0.75rem;
  padding: 0;
  color: rgb(255 255 255 / 0.8);
  background: transparent;
  border: 0;
  border-radius: 999px;
  font: inherit;
  cursor: pointer;
  transition: color 150ms, background-color 200ms;
}

.night-toggle:hover {
  color: #fff;
}

.night-toggle svg {
  width: 1.2rem;
  height: 1.2rem;
}

/* Icon only on desktop; the text still names the button for screen readers */
.night-toggle__label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.nav-toggle,
.nav__social {
  display: none;
}

@media (max-width: 960px) {
  .nav-toggle {
    display: grid;
    place-items: center;
    position: relative;
    z-index: 2;
    width: 2.75rem;
    height: 2.75rem;
    margin-right: -0.6rem;
    padding: 0;
    color: inherit;
    background: transparent;
    border: 0;
    cursor: pointer;
  }

  .hamburger,
  .hamburger::before,
  .hamburger::after {
    display: block;
    width: 1.5rem;
    height: 2px;
    background: #fff;
    transition: transform 250ms ease-in-out, opacity 250ms;
  }

  .hamburger {
    position: relative;
  }

  .hamburger::before,
  .hamburger::after {
    content: '';
    position: absolute;
    left: 0;
  }

  .hamburger::before {
    top: -7px;
  }

  .hamburger::after {
    top: 7px;
  }

  .is-open .hamburger {
    transform: rotate(45deg);
  }

  .is-open .hamburger::before {
    transform: translateY(7px) rotate(90deg);
  }

  .is-open .hamburger::after {
    opacity: 0;
  }

  /* Full-screen menu: a sheet of the hero's blueprint paper. Each link sits on
     a drafting line that is drawn in from the left when the menu opens. */
  .nav {
    position: fixed;
    inset: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: calc(var(--header-h) + 1rem) 1.5rem 2rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    background:
      linear-gradient(var(--blueprint-line) 1px, transparent 1px) 0 0 / 24px 24px,
      linear-gradient(90deg, var(--blueprint-line) 1px, transparent 1px) 0 0 / 24px 24px,
      linear-gradient(var(--blueprint-deep), var(--blueprint-mid));
    opacity: 0;
    visibility: hidden;
    transition: opacity 200ms, visibility 0s linear 200ms;
  }

  .is-open .nav {
    opacity: 1;
    visibility: visible;
    transition: opacity 200ms;
  }

  .nav__list {
    flex: 1 0 auto;
    flex-direction: column;
    gap: 0;
  }

  .nav .nav__item {
    position: relative;
    flex: 1 0 2.75rem;
    max-height: 5rem;
    display: flex;
  }

  .nav .nav__item::after {
    content: '';
    position: absolute;
    inset: auto -1.5rem 0;
    height: 1px;
    background: rgb(255 255 255 / 0.3);
    transform: scaleX(0);
    transform-origin: left;
  }

  .is-open .nav .nav__item::after {
    transform: none;
    transition: transform 450ms cubic-bezier(0.2, 0.7, 0.2, 1) calc(var(--i) * 40ms);
  }

  .nav .nav__item a {
    flex: 1;
    display: flex;
    align-items: center;
    color: #fff;
    font-size: clamp(1.25rem, 4svh, 1.9rem);
    line-height: 1;
    letter-spacing: 0.08em;
  }

  .nav .nav__item a:hover,
  .nav .nav__item a:active {
    background: linear-gradient(90deg, rgb(255 255 255 / 0.12), transparent);
    box-shadow: -1.5rem 0 rgb(255 255 255 / 0.12);
  }

  .header :focus-visible {
    outline-color: #fff;
  }

  .nav__foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.75rem;
  }

  .nav__social {
    display: flex;
  }

  .night-toggle {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    width: auto;
    margin-right: 0;
    padding-inline: 1.1rem;
    color: #fff;
    background: rgb(255 255 255 / 0.1);
  }

  .night-toggle__label {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
}

/* Phones held sideways: two columns so every link fits without scrolling */
@media (max-width: 960px) and (max-height: 520px) and (orientation: landscape) {
  .nav {
    padding-block: var(--header-h) 1rem;
  }

  .nav__list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 3rem;
  }

  .nav__foot {
    padding-top: 1rem;
  }
}

@media (max-width: 960px) and (prefers-reduced-motion: reduce) {
  .is-open .nav .nav__item::after {
    transition: none;
  }
}

/* Hero: blueprint paper with a grid and drafting guide lines around the name */
.blueprint {
  position: relative;
  min-height: 100svh;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1.5rem;
  padding: calc(var(--header-h) + 2rem) 1.5rem 4rem;
  color: #fff;
  text-align: center;
  background:
    linear-gradient(var(--blueprint-line) 1px, transparent 1px) 0 0 / 24px 24px,
    linear-gradient(90deg, var(--blueprint-line) 1px, transparent 1px) 0 0 / 24px 24px,
    radial-gradient(ellipse 70% 45% at 50% 50%, var(--blueprint-glow), var(--blueprint-mid) 45%, var(--blueprint-deep) 100%);
}

.blueprint__name {
  position: relative;
  padding: 0.35em 0.6em;
  font-size: clamp(2rem, 7vw, 4.75rem);
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: transparent;
  -webkit-text-stroke: 1.5px rgb(255 255 255 / 0.9);
}

/* Faint construction lines: a cap line and a baseline that overshoot the text,
   plus short ticks at each end */
.blueprint__name::before,
.blueprint__name::after {
  content: '';
  position: absolute;
  left: -0.4em;
  right: -0.4em;
  height: 1px;
  background: rgb(255 255 255 / 0.4);
}

.blueprint__name::before {
  top: 0.35em;
}

.blueprint__name::after {
  bottom: 0.35em;
}

.blueprint__name span {
  position: relative;
}

.blueprint__name span::before,
.blueprint__name span::after {
  content: '';
  position: absolute;
  top: -0.6em;
  bottom: -0.6em;
  width: 1px;
  background: rgb(255 255 255 / 0.4);
}

.blueprint__name span::before {
  left: -0.3em;
}

.blueprint__name span::after {
  right: -0.15em;
}

.blueprint__role {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 4px;
  color: rgb(255 255 255 / 0.75);
}

.blueprint__scroll {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  width: 1.1rem;
  height: 1.1rem;
  border-right: 2px solid rgb(255 255 255 / 0.7);
  border-bottom: 2px solid rgb(255 255 255 / 0.7);
  transform: translateX(-50%) rotate(45deg);
  animation: nudge 2s ease-in-out infinite;
}

@keyframes nudge {
  50% {
    transform: translate(-50%, 6px) rotate(45deg);
  }
}

/* About: heading, current role, round photo, icons, button */
.about {
  /* The turning skill orbit must never add sideways scrolling */
  overflow-x: clip;
  padding-block: 5rem 4.5rem;
  display: grid;
  justify-items: center;
  gap: 2rem;
  text-align: center;
}

.about__heading {
  margin-bottom: 0;
}

.about__text {
  max-width: 34em;
  font-size: clamp(1.2rem, 2.5vw, 1.5rem);
  font-weight: 300;
  line-height: 1.4;
}

.about__photo {
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
}
</style>
