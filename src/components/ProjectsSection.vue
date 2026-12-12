<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Project } from '../data/profile'

const props = defineProps<{ projects: Project[] }>()

/** Time each project stays up; also drives the progress bar */
const SLIDE_MS = 3000

const track = ref<HTMLElement | null>(null)
const index = ref(0)
/** Slide that go() is scrolling to; scroll events on the way there are ignored */
let target: number | undefined
/** Visitors who ask for less motion move the slides themselves */
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
// Slides wait while off screen, or while someone is reading or using them
const inView = ref(false)
const hovered = ref(false)
const focused = ref(false)
const touched = ref(false)
const sliding = computed(
  () =>
    !reduceMotion &&
    props.projects.length > 1 &&
    inView.value &&
    !hovered.value &&
    !focused.value &&
    !touched.value,
)

function onScroll() {
  const el = track.value
  if (!el) return
  const at = Math.round(el.scrollLeft / el.clientWidth)
  if (target !== undefined && at !== target) return
  target = undefined
  index.value = at
}

function go(to: number) {
  const el = track.value
  if (!el) return
  const count = props.projects.length
  index.value = target = (to + count) % count
  el.scrollTo({ left: target * el.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' })
  // Every move, automatic or manual, gets a full interval before the next one
  restartTimer()
}

let timer: number | undefined
/** Changes with each restart so the progress bar starts over too */
const cycle = ref(0)
function restartTimer() {
  clearInterval(timer)
  cycle.value++
  if (sliding.value) {
    timer = window.setInterval(() => {
      if (!document.hidden) go(index.value + 1)
    }, SLIDE_MS)
  }
}
watch(sliding, restartTimer)

/** The visitor is scrolling, so follow the scroll position again */
function release() {
  target = undefined
}

let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => (inView.value = entry.isIntersecting), {
    threshold: 0.3,
  })
  if (track.value) observer.observe(track.value)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  observer?.disconnect()
})

function onTouchStart() {
  touched.value = true
  release()
}

function onFocusIn(e: FocusEvent) {
  // Only keyboard focus holds the slides; a mouse click shouldn't stop them for good
  focused.value = (e.target as HTMLElement).matches(':focus-visible')
}

const host = (url: string) => new URL(url).hostname
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="container">
      <h2 id="projects-title" class="section-heading">Projects</h2>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="projects-title"
        @pointerenter="hovered = $event.pointerType === 'mouse'"
        @pointerleave="hovered = false"
        @focusin="onFocusIn"
        @focusout="focused = false"
        @touchstart.passive="onTouchStart"
        @touchend="touched = false"
        @touchcancel="touched = false"
      >
        <div class="stage">
          <button
            v-if="projects.length > 1"
            class="arrow arrow--prev"
            type="button"
            aria-label="Previous project"
            @click="go(index - 1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <div ref="track" class="track" @scroll.passive="onScroll" @wheel.passive="release">
            <article
              v-for="(p, i) in projects"
              :key="p.name"
              class="slide"
              :class="{ 'slide--active': i === index }"
              aria-roledescription="slide"
              :aria-label="`${i + 1} of ${projects.length}: ${p.name}`"
            >
              <!-- The screenshot duplicates the Visit site link, so it is hidden from keyboard and screen readers -->
              <component
                :is="p.url ? 'a' : 'div'"
                class="browser"
                :href="p.url"
                :target="p.url ? '_blank' : undefined"
                :rel="p.url ? 'noopener' : undefined"
                :tabindex="p.url ? -1 : undefined"
                aria-hidden="true"
              >
                <span class="browser__bar">
                  <i /><i /><i />
                  <span v-if="p.url" class="browser__url">{{ host(p.url) }}</span>
                </span>
                <img v-if="p.screenshot" :src="p.screenshot" alt="" width="960" height="488" />
                <span v-else class="browser__blank">{{ p.name }}</span>
              </component>
              <div class="slide__text">
                <h3 class="slide__title">{{ p.name }}</h3>
                <p class="slide__summary">{{ p.summary }}</p>
                <ul v-if="p.details?.length" class="slide__details">
                  <li v-for="d in p.details" :key="d">{{ d }}</li>
                </ul>
                <div class="slide__foot">
                  <ul v-if="p.stack?.length" class="tags" aria-label="Built with">
                    <li v-for="s in p.stack" :key="s">{{ s }}</li>
                  </ul>
                  <a v-if="p.url" class="visit" :href="p.url" target="_blank" rel="noopener">
                    Visit site
                    <span class="visually-hidden">: {{ p.name }} (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
          <button
            v-if="projects.length > 1"
            class="arrow arrow--next"
            type="button"
            aria-label="Next project"
            @click="go(index + 1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
        <div v-if="projects.length > 1" class="picker">
          <button
            v-for="(p, i) in projects"
            :key="p.name"
            class="picker__btn"
            type="button"
            :aria-label="p.name"
            :aria-current="i === index ? 'true' : undefined"
            @click="go(i)"
          >
            <span class="picker__bar" aria-hidden="true">
              <span
                v-if="i === index"
                :key="cycle"
                class="picker__fill"
                :class="{ 'picker__fill--run': sliding }"
                :style="{ animationDuration: `${SLIDE_MS}ms` }"
              />
            </span>
            <span class="picker__name">{{ p.name }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage {
  --pad: 2.5rem;
  position: relative;
}

/* A sheet of the hero's blueprint paper; it stays put while the slides scroll over it */
.track {
  display: flex;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  border-radius: 14px;
  color: #fff;
  background:
    linear-gradient(var(--blueprint-line) 1px, transparent 1px) 0 0 / 24px 24px,
    linear-gradient(90deg, var(--blueprint-line) 1px, transparent 1px) 0 0 / 24px 24px,
    linear-gradient(120deg, var(--blueprint-mid), var(--blueprint-deep));
}

.track::-webkit-scrollbar {
  display: none;
}

.track :focus-visible {
  outline-color: #fff;
}

.slide {
  flex: 0 0 100%;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  align-items: center;
  gap: 2.25rem;
  padding: var(--pad);
  scroll-snap-align: start;
}

/* Screenshot in a browser window */
.browser {
  display: block;
  overflow: hidden;
  border-radius: 10px;
  background: var(--clr-footer);
  box-shadow: 0 18px 40px rgb(0 0 0 / 0.35);
  color: inherit;
  text-decoration: none;
  opacity: 0.4;
  scale: 0.96;
  transition: opacity 500ms, scale 500ms;
}

.slide--active .browser {
  opacity: 1;
  scale: 1;
}

.slide--active a.browser:hover {
  scale: 1.015;
}

.browser__bar {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.5rem 0.75rem;
}

.browser__bar i {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.3);
}

.browser__url {
  margin-left: 0.5rem;
  font-size: 0.7rem;
  line-height: 1.4;
  color: rgb(255 255 255 / 0.75);
}

.browser img {
  width: 100%;
  height: auto;
}

.browser__blank {
  display: grid;
  place-items: center;
  aspect-ratio: 960 / 488;
  background: var(--blueprint-glow);
  font-weight: 700;
}

.slide__text {
  opacity: 0;
  translate: 1.5rem 0;
  transition: opacity 500ms, translate 500ms;
}

.slide--active .slide__text {
  opacity: 1;
  translate: 0;
  transition-delay: 150ms;
}

.slide__title {
  font-size: 1.4rem;
  font-weight: 600;
  line-height: 1.25;
}

.slide__summary {
  margin-top: 0.75rem;
  font-size: 0.95rem;
  line-height: 1.6;
}

.slide__details {
  margin: 0.75rem 0 0;
  padding-left: 1.1rem;
  font-size: 0.85rem;
  line-height: 1.55;
  color: rgb(255 255 255 / 0.8);
}

.slide__details li + li {
  margin-top: 0.35rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.tags li {
  padding: 0.2em 0.8em;
  border: 1px solid rgb(255 255 255 / 0.35);
  border-radius: 999px;
  font-size: 0.75rem;
}

.visit {
  display: inline-block;
  margin-top: 1.4rem;
  padding: 0.75em 1.8em;
  border-radius: 999px;
  background: #fff;
  color: var(--clr-ink);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition: opacity 200ms;
}

.visit:hover {
  opacity: 0.85;
}

.arrow {
  position: absolute;
  z-index: 1;
  top: 50%;
  translate: 0 -50%;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 1px solid var(--clr-rule);
  border-radius: 50%;
  background: var(--clr-bg);
  color: var(--clr-text);
  cursor: pointer;
  transition: border-color 200ms, color 200ms;
}

/* Overlap the edges of the panel until there is room beside it */
.arrow--prev {
  left: -1.1rem;
}

.arrow--next {
  right: -1.1rem;
}

.arrow:hover {
  border-color: var(--clr-link);
  color: var(--clr-link);
}

.arrow svg {
  width: 1.1rem;
  height: 1.1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (min-width: 1120px) {
  .arrow--prev {
    left: -3.5rem;
  }

  .arrow--next {
    right: -3.5rem;
  }
}

/* Project names that double as progress bars */
.picker {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 1rem;
  margin-top: 1.25rem;
}

.picker__btn {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.5rem 0;
  border: 0;
  background: none;
  color: var(--clr-muted);
  font: inherit;
  font-size: 0.8rem;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
}

.picker__btn:hover,
.picker__btn[aria-current] {
  color: var(--clr-text);
}

.picker__btn[aria-current] {
  font-weight: 600;
}

.picker__bar {
  width: 100%;
  height: 3px;
  border-radius: 3px;
  overflow: hidden;
  background: var(--clr-rule);
}

/* Full while the slides are waiting; fills up while they run */
.picker__fill {
  display: block;
  height: 100%;
  background: var(--clr-link);
  transform-origin: left;
}

.picker__fill--run {
  animation: fill linear both;
}

@keyframes fill {
  from {
    transform: scaleX(0);
  }
}

@media (max-width: 800px) {
  .stage {
    --pad: 1.75rem;
  }

  .slide {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 1.5rem;
  }

  /* Keep stacked slides short: no description, and the tags share a line with the link */
  .slide__summary,
  .slide__details {
    display: none;
  }

  .slide__foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  .tags,
  .visit {
    margin-top: 0;
  }

  .visit {
    flex-shrink: 0;
    margin-left: auto;
    padding-inline: 1.4em;
  }

  /* One full-width progress bar for the current project; its name is already on the slide */
  .picker {
    display: block;
  }

  .picker__btn {
    width: 100%;
  }

  .picker__btn:not([aria-current]),
  .picker__name {
    display: none;
  }

  /* Level with the screenshot (960 by 488) instead of the text */
  .arrow {
    top: calc(var(--pad) + 2rem + 22vw);
  }
}
</style>
