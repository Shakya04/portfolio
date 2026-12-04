<script setup lang="ts">
import { profile } from './data/profile'
import SiteHero from './components/SiteHero.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteHero :profile="profile" />
  <main id="main">
    <ProjectsSection
      :professional="profile.professionalProjects"
      :academic="profile.academicProjects"
    />
    <TimelineSection :entries="profile.timeline" />
    <SkillsSection :skills="profile.skills" />
  </main>
  <ContactSection :email="profile.email" :links="profile.links" :location="profile.location" />
</template>
