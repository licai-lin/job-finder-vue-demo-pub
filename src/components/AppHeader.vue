<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import ThemeMenu from './ThemeMenu.vue'

const isMobileMenuOpen = ref(false)

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Jobs', to: '/jobs' },
  { label: 'Other', to: '/other' },
]

const navLinkBaseClass =
  'inline-flex min-h-10 items-center justify-center rounded-lg border px-3.5 py-2 text-sm font-semibold leading-tight transition-colors'
const navLinkInactiveClass =
  'border-transparent text-[var(--nav-text)] hover:border-[var(--nav-border)] hover:bg-[var(--nav-hover-bg)] hover:text-[var(--nav-strong)] active:bg-[var(--nav-hover-bg)]'
const navLinkActiveClass =
  'border-[var(--nav-border)] bg-[var(--nav-hover-bg)] text-[var(--nav-strong)]'
</script>

<template>
  <div
    class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:flex-nowrap sm:px-6 lg:px-8"
  >
    <RouterLink class="brand-link" to="/">Job Finder Vue Demo</RouterLink>

    <button
      class="inline-flex size-10 items-center justify-center rounded-lg border border-[var(--nav-border)] text-[var(--nav-strong)] transition hover:bg-[var(--nav-hover-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--nav-strong)] focus:ring-offset-2 focus:ring-offset-[var(--surface)] sm:hidden"
      type="button"
      aria-label="Toggle navigation menu"
      :aria-expanded="isMobileMenuOpen"
      aria-controls="main-navigation"
      @click="isMobileMenuOpen = !isMobileMenuOpen"
    >
      <span class="sr-only">Toggle navigation menu</span>
      <svg
        class="size-5"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <path v-if="!isMobileMenuOpen" d="M4 7h16M4 12h16M4 17h16" />
        <path v-else d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>

    <div
      id="main-navigation"
      class="w-full min-w-0 flex-col items-stretch gap-2 rounded-lg border border-[var(--nav-border)] bg-[var(--surface-raised)] p-3 shadow-sm sm:flex sm:w-auto sm:flex-row sm:items-center sm:justify-end sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none"
      :class="isMobileMenuOpen ? 'flex' : 'hidden'"
    >
      <nav
        class="flex flex-col items-stretch gap-1.5 sm:flex-row sm:items-center sm:justify-end"
        aria-label="Main navigation"
      >
        <RouterLink
          v-for="link in navigationLinks"
          :key="link.to"
          v-slot="{ href, navigate, isExactActive }"
          custom
          :to="link.to"
        >
          <a
            :href="href"
            :aria-current="isExactActive ? 'page' : undefined"
            :class="[navLinkBaseClass, isExactActive ? navLinkActiveClass : navLinkInactiveClass]"
            @click="
              (event) => {
                navigate(event)
                isMobileMenuOpen = false
              }
            "
          >
            {{ link.label }}
          </a>
        </RouterLink>
      </nav>

      <ThemeMenu />
    </div>
  </div>
</template>
