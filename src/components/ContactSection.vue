<script setup lang="ts">
import { ref } from 'vue'
import type { Link } from '../data/profile'

const props = defineProps<{ email: string; links: Link[]; location: string }>()

const copied = ref(false)
let timer: number | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(props.email)
    copied.value = true
    window.clearTimeout(timer)
    timer = window.setTimeout(() => (copied.value = false), 2200)
  } catch {
    window.location.href = `mailto:${props.email}`
  }
}

const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="contact" aria-labelledby="contact-title">
    <div class="wrap">
      <h2 id="contact-title" class="contact__title">Building something with Vue or Laravel? Let’s talk.</h2>

      <div class="contact__email">
        <a :href="`mailto:${email}`">{{ email }}</a>
        <button type="button" class="copy" @click="copyEmail">
          {{ copied ? 'Copied' : 'Copy email' }}
        </button>
        <span class="visually-hidden" aria-live="polite">{{ copied ? 'Email address copied' : '' }}</span>
      </div>

      <ul class="contact__links">
        <li v-for="l in links" :key="l.href">
          <a :href="l.href" target="_blank" rel="noopener">{{ l.label }}</a>
        </li>
      </ul>

      <p class="contact__foot">{{ location }}, Nepal. © {{ year }} Gaurav Shakya</p>
    </div>
  </footer>
</template>

<style scoped>
.contact {
  background: var(--ink);
  color: var(--paper);
  padding-block: clamp(4rem, 10vw, 7rem) 2.5rem;
}

.contact__title {
  font-size: clamp(2rem, 5.5vw, 4rem);
  font-variation-settings: 'wdth' 80;
  max-width: 14em;
  line-height: 1.02;
}

.contact__email {
  margin-top: 2.5rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: 600;
}

.contact__email a {
  color: var(--marigold);
  overflow-wrap: anywhere;
}

.copy {
  font: 600 var(--step--1) / 1 var(--font-display);
  color: var(--paper);
  background: none;
  border: 1.5px solid var(--mist);
  border-radius: 999px;
  padding: 0.55rem 1rem;
  cursor: pointer;
}

.copy:hover {
  border-color: var(--marigold);
  color: var(--marigold);
}

.contact__links {
  list-style: none;
  padding: 0;
  margin: 2rem 0 0;
  display: flex;
  gap: 1.75rem;
  font-family: var(--font-display);
  font-size: var(--step-1);
}

.contact__foot {
  margin-top: 5rem;
  color: var(--mist);
  font-size: var(--step--1);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
