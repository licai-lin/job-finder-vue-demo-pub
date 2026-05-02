<script setup lang="ts">
import { MapPin } from 'lucide-vue-next'
import type { JobCompany } from '@/lib/types'

const props = defineProps<{
  id: string
  type: string
  title: string
  description: string
  salary: string
  location: string
  company?: JobCompany
}>()

const emit = defineEmits<{
  readMore: [id: string]
}>()

function handleReadMore() {
  emit('readMore', props.id)
}
</script>

<template>
  <article
    class="grid h-full grid-rows-[auto_1fr_auto] gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--surface-raised)] p-5 text-left shadow-[var(--shadow-card)]"
  >
    <div class="grid gap-2">
      <p class="text-sm font-medium text-[var(--color-text-muted)]">{{ type }}</p>
      <h3 class="text-xl leading-tight font-extrabold text-[var(--color-heading)]">{{ title }}</h3>
    </div>

    <p class="text-base leading-6 text-[var(--color-text)]">{{ description }}</p>

    <div class="grid gap-4">
      <p class="text-sm font-extrabold text-[var(--color-accent)]">{{ salary }}</p>

      <div
        class="flex items-center gap-1 border-t border-[var(--color-border)] pt-4 text-sm font-semibold text-[var(--color-location)]"
      >
        <MapPin class="size-4 fill-current" aria-hidden="true" />
        <span>{{ location }}</span>
      </div>

      <button
        type="button"
        class="w-full rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-bold text-[var(--color-accent-contrast)] transition-colors hover:bg-[color-mix(in_srgb,var(--color-accent)_86%,black)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        v-on:click="handleReadMore"
      >
        Read More
      </button>
    </div>
  </article>
</template>
