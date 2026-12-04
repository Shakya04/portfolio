<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineEntry } from '../data/profile'

const props = defineProps<{ entries: TimelineEntry[] }>()

const work = computed(() => props.entries.filter((e) => e.kind === 'work'))
const study = computed(() => props.entries.filter((e) => e.kind === 'study'))
</script>

<template>
  <section id="experience" class="section timeline-section" aria-labelledby="experience-title">
    <div class="wrap">
      <h2 id="experience-title" class="section-title">Experience</h2>

      <div class="columns">
        <div>
          <h3 class="column-title">Work</h3>
          <ol class="timeline">
            <li v-for="e in work" :key="e.title" class="entry">
              <p class="entry__years">
                <time>{{ e.start }}</time>–<time>{{ e.end }}</time>
              </p>
              <div>
                <p class="entry__title">{{ e.title }}</p>
                <p class="entry__org">{{ e.org }}, {{ e.place }}</p>
                <p v-if="e.note" class="entry__note">{{ e.note }}</p>
              </div>
            </li>
          </ol>
        </div>

        <div>
          <h3 class="column-title">Education</h3>
          <ol class="timeline">
            <li v-for="e in study" :key="e.title" class="entry">
              <p class="entry__years">
                <time>{{ e.start }}</time>–<time>{{ e.end }}</time>
              </p>
              <div>
                <p class="entry__title">{{ e.title }}</p>
                <p class="entry__org">{{ e.org }}, {{ e.place }}</p>
                <p v-if="e.note" class="entry__note">{{ e.note }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline-section {
  background: var(--paper-deep);
}

.columns {
  display: grid;
  gap: 3.5rem;
}

.column-title {
  font-size: var(--step-1);
  margin-bottom: 1.5rem;
}

.timeline {
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
}

.entry {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  gap: 1.25rem;
  padding-bottom: 2rem;
  position: relative;
}

/* The thread running down the years */
.entry::before {
  content: '';
  position: absolute;
  left: 7.5rem;
  top: 0.55rem;
  bottom: -0.55rem;
  width: 2px;
  margin-left: 0.55rem;
  background: color-mix(in srgb, var(--ink) 20%, transparent);
}

.entry:last-child::before {
  display: none;
}

.entry::after {
  content: '';
  position: absolute;
  left: 7.5rem;
  top: 0.35rem;
  width: 0.8rem;
  height: 0.8rem;
  margin-left: 0.15rem;
  border-radius: 50%;
  background: var(--marigold);
  box-shadow: inset 0 0 0 0.22rem #b86e05;
}

.entry > div {
  padding-left: 1.25rem;
}

.entry__years {
  font-family: var(--font-display);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  font-size: var(--step-0);
}

.entry__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--step-1);
  line-height: 1.25;
}

.entry__org {
  margin-top: 0.25rem;
}

.entry__note {
  margin-top: 0.35rem;
  color: var(--moss);
  font-style: italic;
  max-width: 30em;
}

@media (min-width: 960px) {
  .columns {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}

@media (max-width: 480px) {
  .entry {
    grid-template-columns: 1fr;
    gap: 0.25rem;
    padding-left: 1.6rem;
  }
  .entry::before,
  .entry::after {
    left: 0;
  }
  .entry::before {
    margin-left: 0.4rem;
  }
  .entry::after {
    margin-left: 0;
  }
  .entry > div {
    padding-left: 0;
  }
}
</style>
