<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Profile } from '../data/profile'
import SocialLinks from './SocialLinks.vue'
import photo from '../assets/me.jpg'

const props = defineProps<{ profile: Profile }>()

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Employment', href: '#employment' },
  { label: 'Projects', href: '#projects' },
  { label: 'Academic', href: '#academic' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const firstName = props.profile.name.split(' ')[0]

const open = ref(false)
watch(open, (v) => document.body.classList.toggle('nav-open', v))

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.classList.remove('nav-open')
})
</script>

<template>
  <header class="header" :class="{ 'is-open': open }">
    <a class="site-title" href="#home">{{ profile.name }}</a>
    <button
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
      <ul>
        <li v-for="item in nav" :key="item.href">
          <a :href="item.href" @click="open = false">{{ item.label }}</a>
        </li>
      </ul>
    </nav>
  </header>

  <div id="home" class="blueprint">
    <p class="blueprint__name"><span>{{ profile.name }}</span></p>
    <p class="blueprint__role">{{ profile.role }} · {{ profile.location }}</p>
    <a class="blueprint__scroll" href="#intro" aria-label="Scroll to introduction"></a>
  </div>

  <section id="intro" class="intro container" aria-labelledby="intro-title">
    <h1 id="intro-title" class="intro__title">
      <strong>Hi, I’m {{ firstName }}</strong>, a {{ profile.role.toLowerCase() }} working with Vue.js
      and Laravel.
    </h1>
    <p class="intro__text">{{ profile.intro }}</p>
    <img
      class="intro__photo"
      :src="photo"
      :alt="`Portrait of ${profile.name}`"
      width="200"
      height="200"
    />
    <SocialLinks :email="profile.email" :links="profile.links" />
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
  background: var(--clr-header);
  backdrop-filter: blur(6px);
  color: #fff;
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

.nav ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 2rem;
}

.nav a {
  color: rgb(255 255 255 / 0.8);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.75rem;
  font-weight: 600;
  transition: color 150ms;
}

.nav a:hover {
  color: #fff;
}

.nav-toggle {
  display: none;
}

@media (max-width: 760px) {
  .nav-toggle {
    display: block;
    position: relative;
    z-index: 2;
    padding: 1rem 0.5rem;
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

  .nav {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    background: rgb(26 26 26 / 0.97);
    opacity: 0;
    visibility: hidden;
    transition: opacity 250ms, visibility 0s linear 250ms;
  }

  .is-open .nav {
    opacity: 1;
    visibility: visible;
    transition: opacity 250ms;
  }

  .nav ul {
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .nav a {
    font-size: 1.1rem;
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

/* Intro: centred statement, round photo, icons, button */
.intro {
  padding-block: 5rem 4.5rem;
  display: grid;
  justify-items: center;
  gap: 2rem;
  text-align: center;
}

.intro__title {
  max-width: 34em;
  font-size: clamp(1.4rem, 3vw, 1.9rem);
  font-weight: 300;
  line-height: 1.4;
}

.intro__title strong {
  font-weight: 700;
}

.intro__text {
  max-width: 38em;
  color: var(--clr-muted);
  margin-top: -0.75rem;
}

.intro__photo {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
}
</style>
