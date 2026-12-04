<script setup lang="ts">
import { profile } from './data/profile'
import SiteHero from './components/SiteHero.vue'
import EmploymentSection from './components/EmploymentSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import AcademicSection from './components/AcademicSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteHero :profile="profile" />
  <main id="main">
    <div class="container"><hr class="rule" /></div>
    <EmploymentSection :entries="profile.timeline" />
    <div class="container"><hr class="rule" /></div>
    <ProjectsSection :projects="profile.professionalProjects" />
    <div class="container"><hr class="rule" /></div>
    <AcademicSection :projects="profile.academicProjects" />
    <AboutSection :current="profile.current" :skills="profile.skills" :entries="profile.timeline" />
  </main>
  <ContactSection
    :name="profile.name"
    :email="profile.email"
    :links="profile.links"
    :location="profile.location"
  />
</template>
