<script setup lang="ts">
import { ref } from 'vue'
import type { Project } from '../data/profile'

defineProps<{ professional: Project[]; academic: Project[] }>()

const openProject = ref<string | null>(null)

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-")

function toggle(name: string) {
  openProject.value = openProject.value === name ? null : name
}
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="wrap">
      <h2 id="projects-title" class="section-title">Projects</h2>

      <ul class="projects">
        <li v-for="p in professional" :key="p.name" class="project">
          <div class="project__head">
            <h3 class="project__name">{{ p.name }}</h3>
            <p v-if="p.stack" class="project__stack">{{ p.stack.join(', ') }}</p>
          </div>
          <div class="project__body">
            <p class="project__summary">{{ p.summary }}</p>
            <template v-if="p.details?.length">
              <button
                class="project__toggle"
                type="button"
                :aria-expanded="openProject === p.name"
                :aria-controls="`details-${slug(p.name)}`"
                @click="toggle(p.name)"
              >
                {{ openProject === p.name ? 'Hide details' : 'Show details' }}
              </button>
              <ul
                v-show="openProject === p.name"
                :id="`details-${slug(p.name)}`"
                class="project__details"
              >
                <li v-for="d in p.details" :key="d">{{ d }}</li>
              </ul>
            </template>
          </div>
        </li>
      </ul>

      <h3 class="academic-title">From university</h3>
      <ul class="academic">
        <li v-for="p in academic" :key="p.name">
          <p class="academic__name">{{ p.name }}</p>
          <p>{{ p.summary }}</p>
          <p class="academic__meta">{{ p.context }}, built with {{ p.stack?.join(' and ') }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.projects {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--ink);
}

.project {
  display: grid;
  gap: 0.75rem 3rem;
  padding-block: 2rem;
  border-bottom: 1px solid color-mix(in srgb, var(--ink) 25%, transparent);
}

.project__name {
  font-size: var(--step-2);
  font-variation-settings: 'wdth' 90;
}

.project__stack {
  margin-top: 0.4rem;
  color: var(--moss);
  font-style: italic;
}

.project__summary {
  max-width: var(--measure);
  font-size: var(--step-1);
  line-height: 1.5;
}

.project__toggle {
  margin-top: 1rem;
  font: 600 var(--step--1) / 1 var(--font-display);
  color: var(--ink);
  background: none;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  padding: 0.5rem 0.95rem;
  cursor: pointer;
}

.project__toggle:hover {
  background: var(--ink);
  color: var(--paper);
}

.project__details {
  margin: 1rem 0 0;
  padding-left: 1.1rem;
  max-width: var(--measure);
}

.project__details li::marker {
  color: var(--marigold-deep);
}

.project__details li + li {
  margin-top: 0.4rem;
}

.academic-title {
  font-size: var(--step-1);
  margin-top: 4rem;
  margin-bottom: 1.25rem;
}

.academic {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 2rem;
}

.academic li {
  max-width: 24rem;
}

.academic__name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--step-0);
  margin-bottom: 0.25rem;
}

.academic__meta {
  margin-top: 0.4rem;
  color: var(--moss);
  font-size: var(--step--1);
}

@media (min-width: 820px) {
  .project {
    grid-template-columns: minmax(14rem, 1fr) 2fr;
  }
  .academic {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
