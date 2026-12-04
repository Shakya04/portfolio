<script setup lang="ts">
import { computed } from 'vue'
import type { TimelineEntry } from '../data/profile'
import SummaryTile from './SummaryTile.vue'

const props = defineProps<{ entries: TimelineEntry[] }>()

const work = computed(() => props.entries.filter((e) => e.kind === 'work'))
</script>

<template>
  <section id="employment" class="section" aria-labelledby="employment-title">
    <div class="container">
      <h2 id="employment-title" class="section-heading">Employment</h2>
      <div class="tile-row tile-row--wide">
        <SummaryTile
          v-for="(e, i) in work"
          :key="e.title"
          :index="i"
          :label="e.org"
          :image="e.logo"
          :href="e.url"
          :title="e.org"
          :excerpt="e.title"
          :meta="`${e.start} – ${e.end} · ${e.place}`"
          :details="e.note ? [e.note] : undefined"
        />
      </div>
    </div>
  </section>
</template>
