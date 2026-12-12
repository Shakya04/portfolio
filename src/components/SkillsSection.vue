<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineEntry } from '../data/profile'

const props = defineProps<{
  skills: { group: string; items: string[] }[]
  entries: TimelineEntry[]
}>()

const study = computed(() => props.entries.filter((e) => e.kind === 'study'))
</script>

<template>
  <section id="skills" class="section skills" aria-labelledby="skills-title">
    <div class="container">
      <h2 id="skills-title" class="section-heading">Skills &amp; education</h2>

      <div class="skills__cols">
        <div>
          <h3 class="skills__label">Skills</h3>
          <dl class="list">
            <div v-for="s in skills" :key="s.group" class="list__row">
              <dt>{{ s.group }}</dt>
              <dd>{{ s.items.join(', ') }}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h3 class="skills__label">Education</h3>
          <dl class="list">
            <div v-for="e in study" :key="e.title" class="list__row">
              <dt>
                <time>{{ e.start }}</time>–<time>{{ e.end }}</time>
              </dt>
              <dd>
                <strong>{{ e.title }}</strong>
                <span class="list__sub">{{ e.org }}, {{ e.place }}<template v-if="e.note"> · {{ e.note }}</template></span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  background: var(--clr-bg-alt);
}

.skills__cols {
  display: grid;
  gap: 3rem;
}

.skills__label {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 3px;
  margin-bottom: 1rem;
}

.list {
  margin: 0;
}

.list__row {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  gap: 1rem;
  padding-block: 0.9rem;
  border-top: 1px solid var(--clr-rule);
}

.list dt {
  color: var(--clr-muted);
  font-size: 0.9rem;
}

.list dd {
  margin: 0;
}

.list strong {
  display: block;
  font-weight: 600;
}

.list__sub {
  font-size: 0.9rem;
  color: var(--clr-muted);
}

@media (min-width: 800px) {
  .skills__cols {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}
</style>
