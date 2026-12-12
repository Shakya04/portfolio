<script setup lang="ts">
import { skillIcons } from '../data/skillIcons'

/** The slot holds whatever sits in the middle of the orbit */
defineProps<{ skills: string[] }>()
</script>

<template>
  <div class="orbit">
    <div class="orbit__centre"><slot /></div>
    <ul class="orbit__ring" aria-label="Skills">
      <li
        v-for="(s, i) in skills"
        :key="s"
        class="orbit__slot"
        :style="{ '--a': `${(i / skills.length) * 360}deg` }"
      >
        <div class="orbit__skill">
          <span class="orbit__icon" aria-hidden="true">
            <svg v-if="skillIcons[s]" viewBox="0 0 24 24">
              <path v-if="skillIcons[s].back" :d="skillIcons[s].back.path" :fill="skillIcons[s].back.colour" />
              <path :d="skillIcons[s].path" :fill="skillIcons[s].colour" />
            </svg>
            <template v-else>{{ s.charAt(0) }}</template>
          </span>
          <span class="orbit__label">{{ s }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* --r is the orbit radius; the box leaves room for the skills riding on it */
.orbit {
  --r: clamp(100px, calc(50vw - 46px), 200px);
  --skill: 76px;
  --turn: 60s;
  position: relative;
  display: grid;
  place-items: center;
  width: calc(2 * var(--r) + var(--skill));
  height: calc(2 * var(--r) + var(--skill));
  /* Use the container's side padding on phones instead of widening the page */
  margin-inline: -1.5rem;
}

/* Drafting guides: the orbit itself and a faint circle around the photo */
.orbit::before,
.orbit::after {
  content: '';
  position: absolute;
  inset: calc(var(--skill) / 2);
  border: 1px dashed var(--clr-orbit);
  border-radius: 50%;
}

.orbit::after {
  inset: calc(50% - var(--r) * 0.62);
  border-style: solid;
  border-color: var(--clr-rule);
}

.orbit__centre {
  width: calc(var(--r) * 1.1);
}

/* The ring and slots are zero-sized points: a full-size box would poke past the
   screen edge as it turns and make phones scroll sideways */
.orbit__ring {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  list-style: none;
  margin: 0;
  padding: 0;
  animation: orbit var(--turn) linear infinite;
}

.orbit__slot {
  position: absolute;
  transform: rotate(var(--a)) translateY(calc(var(--r) * -1)) rotate(calc(var(--a) * -1));
}

/* Turns against the ring so the icons and names stay upright */
.orbit__skill {
  position: absolute;
  width: var(--skill);
  height: var(--skill);
  margin: calc(var(--skill) / -2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  animation: orbit var(--turn) linear infinite reverse;
}

.orbit:hover .orbit__ring,
.orbit:hover .orbit__skill {
  animation-play-state: paused;
}

.orbit__icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--clr-orbit);
  border-radius: 50%;
  background: var(--clr-bg);
  color: var(--clr-link);
  font-weight: 700;
}

.orbit__icon svg {
  width: 1.35rem;
  height: 1.35rem;
}

.orbit__label {
  padding-inline: 0.3em;
  background: var(--clr-bg);
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.3;
}

@keyframes orbit {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .orbit__ring,
  .orbit__skill {
    animation: none;
  }
}
</style>
