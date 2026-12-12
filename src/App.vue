<script setup lang="ts">
import { profile } from './data/profile'
import SiteHero from './components/SiteHero.vue'
import EmploymentSection from './components/EmploymentSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import AcademicSection from './components/AcademicSection.vue'
import EducationSection from './components/EducationSection.vue'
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
    <EducationSection :entries="profile.timeline" />
  </main>
  <ContactSection
    :name="profile.name"
    :email="profile.email"
    :links="[...profile.links, ...profile.socials]"
    :location="profile.location"
  />
</template>
