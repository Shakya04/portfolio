<script setup lang="ts">
import MarigoldGarland from './MarigoldGarland.vue'
import type { Profile } from '../data/profile'

defineProps<{ profile: Profile }>()

const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
</script>

<template>
  <header class="hero">
    <nav class="hero__nav wrap" aria-label="Main">
      <a class="hero__mark" href="#top">GS</a>
      <ul>
        <li v-for="item in nav" :key="item.href">
          <a :href="item.href">{{ item.label }}</a>
        </li>
      </ul>
    </nav>

    <MarigoldGarland />

    <div class="hero__body wrap" id="top">
      <h1 class="hero__name">
        <span>Gaurav</span>
        <span>Shakya</span>
      </h1>

      <div class="hero__side">
        <p class="hero__role">{{ profile.role }}, {{ profile.location }}</p>
        <p class="hero__intro">{{ profile.intro }}</p>
        <p class="hero__now">Now: {{ profile.current }}</p>

        <div class="hero__actions">
          <a class="btn btn--solid" href="#projects">See my projects</a>
          <a class="btn" :href="`mailto:${profile.email}`">Email me</a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero {
  background: var(--ink);
  color: var(--paper);
  padding-bottom: clamp(4rem, 9vw, 7rem);
}

.hero__nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: 1.5rem 1rem;
  font-family: var(--font-display);
  font-size: var(--step-0);
}

.hero__nav ul {
  display: flex;
  gap: clamp(1rem, 3vw, 2rem);
  list-style: none;
  margin: 0;
  padding: 0;
}

.hero__nav a {
  text-decoration: none;
}

.hero__nav a:hover {
  color: var(--marigold);
}

.hero__mark {
  font-weight: 800;
  font-size: var(--step-1);
  letter-spacing: -0.03em;
}

.hero__body {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  margin-top: clamp(2rem, 6vw, 4.5rem);
}

.hero__name {
  font-size: var(--step-hero);
  font-weight: 800;
  font-variation-settings: 'wdth' 75;
  line-height: 0.86;
  letter-spacing: -0.035em;
}

.hero__name span {
  display: block;
}

.hero__name span + span {
  padding-left: 0.6em;
  color: var(--marigold);
}

.hero__side {
  max-width: var(--measure);
  display: grid;
  gap: 1.25rem;
  align-content: end;
}

.hero__role {
  font-family: var(--font-display);
  font-size: var(--step-1);
  font-weight: 600;
}

.hero__intro {
  font-size: var(--step-1);
  line-height: 1.5;
  color: var(--paper);
}

.hero__now {
  color: var(--mist);
  font-style: italic;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.75rem;
}

.btn {
  font-family: var(--font-display);
  font-weight: 600;
  text-decoration: none;
  padding: 0.7rem 1.3rem;
  border: 1.5px solid var(--mist);
  border-radius: 999px;
  transition: background-color 150ms, color 150ms, border-color 150ms;
}

.btn:hover {
  border-color: var(--marigold);
  color: var(--marigold);
}

.btn--solid {
  background: var(--marigold);
  border-color: var(--marigold);
  color: var(--ink);
}

.btn--solid:hover {
  background: var(--paper);
  border-color: var(--paper);
  color: var(--ink);
}

@media (min-width: 900px) {
  .hero__body {
    grid-template-columns: 1.25fr 1fr;
    align-items: end;
  }
}

@media (max-width: 560px) {
  .hero__nav ul {
    gap: 0.9rem;
    font-size: var(--step--1);
  }
}
</style>
