<template>
  <div class="home-view">
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <ProjectsSection />
  </div>
</template>

<script setup>
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import ServicesSection from '../components/ServicesSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
</script>

<style scoped>
.home-view {
  width: 100%;
}
</style>
