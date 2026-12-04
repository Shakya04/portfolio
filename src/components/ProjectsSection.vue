<script setup lang="ts">
import type { Project } from '../data/profile'
import SummaryTile from './SummaryTile.vue'

const props = defineProps<{ professional: Project[]; academic: Project[] }>()

// Professional tiles start at colour 2; continue the rotation after them
const offset = props.professional.length + 2
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="container">
      <h2 id="projects-title" class="section-heading">Projects</h2>
      <div class="tile-row">
        <SummaryTile
          v-for="(p, i) in professional"
          :key="p.name"
          :index="i + 2"
          :label="p.name"
          :title="p.name"
          :excerpt="p.summary"
          :meta="p.stack?.join(' · ')"
          :details="p.details"
        />
      </div>

      <h3 class="sub-heading">From university</h3>
      <div class="tile-row">
        <SummaryTile
          v-for="(p, i) in academic"
          :key="p.name"
          :index="i + offset"
          :label="p.name"
          :title="p.name"
          :excerpt="p.summary"
          :meta="`${p.context} · ${p.stack?.join(', ')}`"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.sub-heading {
  margin: 4.5rem 0 2rem;
  text-align: center;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--clr-muted);
}
</style>
