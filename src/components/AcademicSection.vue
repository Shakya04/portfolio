<script setup lang="ts">
import type { Project } from '../data/profile'
import SummaryTile from './SummaryTile.vue'

defineProps<{ projects: Project[] }>()
</script>

<template>
  <section id="academic" class="section" aria-labelledby="academic-title">
    <div class="container">
      <h2 id="academic-title" class="section-heading">Academic Projects</h2>
      <div class="tile-row">
        <SummaryTile
          v-for="(p, i) in projects"
          :key="p.name"
          :index="i"
          plain
          :label="p.name"
          :title="p.name"
          :excerpt="p.summary"
          :meta="`${p.context} · ${p.stack?.join(', ')}`"
        />
      </div>
    </div>
  </section>
</template>
