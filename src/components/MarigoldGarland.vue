<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{ count?: number }>(), { count: 28 })

const width = 1200
const sag = 46

// Each flower sits on a gentle catenary-like curve across the hero.
const flowers = computed(() =>
  Array.from({ length: props.count }, (_, i) => {
    const t = i / (props.count - 1)
    const x = 20 + t * (width - 40)
    const y = 14 + Math.sin(t * Math.PI) * sag
    const r = i % 3 === 1 ? 9 : 11
    return { x, y, r, i }
  }),
)

const stringPath = computed(() => {
  const pts = flowers.value
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
})
</script>

<template>
  <svg
    class="garland"
    :viewBox="`0 0 ${width} ${sag + 34}`"
    preserveAspectRatio="none"
    aria-hidden="true"
    focusable="false"
  >
    <path class="garland__string" :d="stringPath" />
    <g
      v-for="f in flowers"
      :key="f.i"
      class="garland__flower"
      :style="{ '--i': f.i, transformOrigin: `${f.x}px ${f.y}px` }"
    >
      <circle :cx="f.x" :cy="f.y" :r="f.r" class="garland__petals" />
      <circle :cx="f.x" :cy="f.y" :r="f.r * 0.38" class="garland__heart" />
    </g>
  </svg>
</template>

<style scoped>
.garland {
  display: block;
  width: 100%;
  height: clamp(48px, 7vw, 84px);
  overflow: visible;
}

.garland__string {
  fill: none;
  stroke: var(--mist);
  stroke-opacity: 0.45;
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
  stroke-dasharray: 1400;
  stroke-dashoffset: 1400;
  animation: draw 1.1s ease-out forwards;
}

.garland__petals {
  fill: var(--marigold);
}

.garland__heart {
  fill: #b86e05;
}

.garland__flower {
  opacity: 0;
  transform: scale(0.2);
  animation: bloom 420ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: calc(500ms + var(--i) * 45ms);
}

@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes bloom {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .garland__string {
    stroke-dashoffset: 0;
  }
  .garland__flower {
    opacity: 1;
    transform: none;
  }
}
</style>
