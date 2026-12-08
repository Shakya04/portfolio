<script setup lang="ts">
import type { Project } from '../data/profile'
import SummaryTile from './SummaryTile.vue'

defineProps<{ projects: Project[] }>()
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="container">
      <h2 id="projects-title" class="section-heading">Projects</h2>
      <div class="tile-row">
        <SummaryTile
          v-for="(p, i) in projects"
          :key="p.name"
          :index="i + 2"
          :label="p.name"
          :href="p.url"
          :title="p.name"
          :excerpt="p.summary"
          :meta="p.stack?.join(' · ')"
          :details="p.details"
        />
      </div>
    </div>
  </section>
</template>
