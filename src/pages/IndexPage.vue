<template>
  <div>
    <IntroAnimation v-if="!siteReady" @done="siteReady = true" />
    <div v-if="siteReady">
      <AppNav />
      <div id="home"><HeroSection /></div>
      <div id="techstack"><TechStack /></div>
      <div id="about"><AboutSection /></div>
      <div id="education"><EducationSection /></div>
      <div id="projects"><ProjectsSection /></div>
      <div id="contact"><ContactSection /></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import IntroAnimation from 'src/components/IntroAnimation.vue'
import AppNav from 'src/components/AppNav.vue'
import HeroSection from 'src/components/HeroSection.vue'
import TechStack from 'src/components/TechStack.vue'
import AboutSection from 'src/components/AboutSection.vue'
import EducationSection from 'src/components/EducationSection.vue'
import ProjectsSection from 'src/components/ProjectsSection.vue'
import ContactSection from 'src/components/ContactSection.vue'

const siteReady = ref(false)

</script> 
