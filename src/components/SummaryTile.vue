<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  /** Text drawn large on the coloured tile */
  label: string
  title: string
  excerpt: string
  meta?: string
  details?: string[]
  /** Optional logo image; drawn on a white tile instead of the solid colour */
  image?: string
  /** The image is a screenshot: fill the tile with it instead of centring it like a logo */
  screenshot?: boolean
  /** Optional external link for the tile art and title, opened in a new tab */
  href?: string
  /** Position in the row; picks the tile colour */
  index: number
  /** Hide the coloured block and show only the text */
  plain?: boolean
}>()

const open = ref(false)
const id = computed(() => `tile-${props.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`)
const colour = computed(() => `var(--tile-${(props.index % 5) + 1})`)
// The yellow tile needs dark text; the rest take white
const dark = computed(() => props.index % 5 === 4)
</script>

<template>
  <article class="tile" :class="{ 'tile--plain': plain }">
    <!-- The art duplicates the title link, so it is hidden from keyboard and screen readers -->
    <component
      v-if="!plain"
      :is="href ? 'a' : 'div'"
      class="tile__art"
      :class="image ? (screenshot ? 'tile__art--shot' : 'tile__art--logo') : { 'tile__art--dark': dark }"
      :style="image ? undefined : { background: colour }"
      :href="href"
      :target="href ? '_blank' : undefined"
      :rel="href ? 'noopener' : undefined"
      :tabindex="href ? -1 : undefined"
      aria-hidden="true"
    >
      <img v-if="image" :src="image" alt="" loading="lazy" />
      <span v-else>{{ label }}</span>
    </component>
    <!-- Image tiles show meta above the title; plain tiles show it below the excerpt -->
    <p v-if="meta && !plain" class="tile__meta">{{ meta }}</p>
    <h3 class="tile__title">
      <a v-if="href" :href="href" target="_blank" rel="noopener">
        {{ title }}
        <span class="visually-hidden"> (opens in a new tab)</span>
      </a>
      <template v-else>{{ title }}</template>
    </h3>
    <p class="tile__excerpt">{{ excerpt }}</p>
    <p v-if="meta && plain" class="tile__meta">{{ meta }}</p>
    <template v-if="details?.length">
      <button
        class="tile__more"
        type="button"
        :aria-expanded="open"
        :aria-controls="id"
        @click="open = !open"
      >
        {{ open ? 'Show less ↑' : 'Read more →' }}
      </button>
      <ul v-show="open" :id="id" class="tile__details">
        <li v-for="d in details" :key="d">{{ d }}</li>
      </ul>
    </template>
  </article>
</template>

<style scoped>
.tile {
  text-align: left;
}

.tile--plain .tile__meta {
  margin-top: 0.5rem;
}

.tile__art {
  aspect-ratio: 1 / 1;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  color: #fff;
  text-align: center;
  font-weight: 700;
  font-size: 1.35rem;
  line-height: 1.2;
  letter-spacing: -0.01em;
  transition: opacity 250ms;
}

.tile__art--dark {
  color: var(--clr-text);
}

.tile__art--logo {
  background: #fff;
  border: 1px solid var(--clr-rule);
}

.tile__art--logo img {
  width: 75%;
  height: auto;
}

.tile__art--shot {
  aspect-ratio: 960 / 488;
  padding: 0;
  border: 1px solid var(--clr-rule);
  overflow: hidden;
}

.tile__art--shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tile:hover .tile__art {
  opacity: 0.88;
}

.tile__meta {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: var(--clr-muted);
}

.tile__title {
  margin-top: 0.15rem;
  font-size: 1.15rem;
  font-weight: 600;
  line-height: 1.3;
}

.tile__title a {
  color: inherit;
  text-decoration: none;
}

.tile__title a:hover {
  color: var(--clr-link);
  text-decoration: underline;
}

.tile__excerpt {
  margin-top: 0.5rem;
  font-size: 0.95rem;
}

.tile__more {
  margin-top: 0.6rem;
  padding: 0;
  background: none;
  border: 0;
  color: var(--clr-link);
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;
}

.tile__more:hover {
  text-decoration: underline;
}

.tile__details {
  margin: 0.6rem 0 0;
  padding-left: 1.1rem;
  font-size: 0.9rem;
}

.tile__details li + li {
  margin-top: 0.35rem;
}
</style>
