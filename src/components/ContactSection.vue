<script setup lang="ts">
import { ref } from 'vue'
import type { Link } from '../data/profile'
import SocialLinks from './SocialLinks.vue'

const props = defineProps<{ name: string; email: string; links: Link[]; location: string }>()

const copied = ref(false)
let timer: number | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(props.email)
    copied.value = true
    window.clearTimeout(timer)
    timer = window.setTimeout(() => (copied.value = false), 2200)
  } catch {
    window.location.href = `mailto:${props.email}`
  }
}

const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="footer" aria-labelledby="contact-title">
    <div class="container footer__inner">
      <h2 id="contact-title" class="footer__title">Get in touch</h2>
      <p>
        <a class="footer__mail" :href="`mailto:${email}`">{{ email }}</a>
      </p>
      <button type="button" class="footer__copy" @click="copyEmail">
        {{ copied ? 'Copied' : 'Copy email' }}
      </button>
      <span class="visually-hidden" aria-live="polite">{{ copied ? 'Email address copied' : '' }}</span>

      <SocialLinks :email="email" :links="links" light />

      <hr class="footer__rule" />

      <nav class="footer__nav" aria-label="Footer">
        <a href="#home">Back to top</a>
        <a href="#about">About</a>
        <a href="#employment">Employment</a>
        <a href="#projects">Projects</a>
        <a href="#academic">Academic</a>
        <a href="#education">Education</a>
      </nav>
      <p class="footer__copyright">© {{ year }} {{ name }} · {{ location }}, Nepal</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--clr-footer);
  color: rgb(255 255 255 / 0.7);
  padding-block: 4rem 2.5rem;
  text-align: center;
}

.footer__inner {
  display: grid;
  justify-items: center;
  gap: 1.25rem;
}

.footer__title {
  color: #fff;
  font-size: 1.2rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 4px;
}

.footer__mail {
  color: #fff;
  font-size: clamp(1.1rem, 3vw, 1.5rem);
  font-weight: 300;
  text-decoration: none;
  word-break: break-word;
}

.footer__mail:hover {
  text-decoration: underline;
}

.footer__copy {
  background: transparent;
  border: 1px solid rgb(255 255 255 / 0.3);
  border-radius: 999px;
  color: rgb(255 255 255 / 0.8);
  font: inherit;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  padding: 0.45em 1.4em;
  cursor: pointer;
}

.footer__copy:hover {
  border-color: #fff;
  color: #fff;
}

.footer__rule {
  width: 100%;
  border: 0;
  border-top: 1px solid rgb(255 255 255 / 0.15);
  margin: 1.5rem 0 0.5rem;
}

.footer__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1.75rem;
}

.footer__nav a {
  color: rgb(255 255 255 / 0.7);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.7rem;
  font-weight: 600;
}

.footer__nav a:hover {
  color: #fff;
}

.footer__copyright {
  font-size: 0.8rem;
  color: rgb(255 255 255 / 0.45);
}
</style>
