<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <header class="site-header">
    <AppHeader />
  </header>

  <main
    class="flex w-full justify-center px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-14"
    aria-label="Page content"
  >
    <RouterView />
  </main>
</template>

<style scoped src="./App.css"></style>
