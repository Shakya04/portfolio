<script setup lang="ts">
defineProps<{
  skills: { group: string; items: string[] }[]
}>()
</script>

<template>
  <section id="skills" class="section" aria-labelledby="skills-title">
    <div class="wrap">
      <h2 id="skills-title" class="section-title">Skills</h2>
      <dl class="skills">
        <div v-for="s in skills" :key="s.group" class="skills__row">
          <dt>{{ s.group }}</dt>
          <dd>{{ s.items.join(', ') }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.skills {
  margin: 0;
}

.skills__row {
  display: grid;
  grid-template-columns: 8rem 1fr;
  gap: 1rem;
  padding-block: 1rem;
  border-top: 1px solid color-mix(in srgb, var(--ink) 25%, transparent);
}

.skills__row:last-child {
  border-bottom: 1px solid color-mix(in srgb, var(--ink) 25%, transparent);
}

.skills dt {
  color: var(--moss);
  font-style: italic;
}

.skills dd {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: var(--step-1);
  line-height: 1.3;
}
</style>
