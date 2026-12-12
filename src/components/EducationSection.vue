<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineEntry } from '../data/profile'

const props = defineProps<{ entries: TimelineEntry[] }>()

const study = computed(() => props.entries.filter((e) => e.kind === 'study'))
</script>

<template>
  <section id="education" class="section education" aria-labelledby="education-title">
    <div class="container">
      <h2 id="education-title" class="section-heading">Education</h2>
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
  </section>
</template>

<style scoped>
.education {
  background: var(--clr-bg-alt);
}

.list {
  max-width: 40rem;
  margin: 0 auto;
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
</style>
