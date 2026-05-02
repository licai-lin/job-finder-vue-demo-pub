<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { ArrowLeft, BriefcaseBusiness, DollarSign, Mail, MapPin, Phone } from 'lucide-vue-next'
import type { JobListing } from '@/lib/types'

defineProps<{
  job: JobListing
}>()

const emit = defineEmits<{
  close: []
}>()

function handleClose() {
  emit('close')
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    handleClose()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div
      class="fixed inset-0 z-50 grid items-start justify-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--background)_94%,black)] px-4 pt-4 pb-6 sm:pt-8"
      role="dialog"
      aria-modal="true"
      v-bind:aria-label="`${job.title} job details`"
      v-on:click.self="handleClose"
    >
      <div
        class="grid max-h-[min(88vh,820px)] w-full max-w-5xl overflow-y-auto rounded-lg bg-[var(--background)] px-4 py-6 text-left shadow-2xl sm:px-6"
      >
        <div class="grid w-full gap-6 text-left">
          <button
            type="button"
            class="inline-flex w-fit items-center gap-2 text-sm font-bold text-[var(--color-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            v-on:click="handleClose"
          >
            <ArrowLeft class="size-4" aria-hidden="true" />
            Back to jobs
          </button>

          <article
            class="grid gap-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-background-soft)] px-4 py-8 shadow-[var(--shadow-card)] sm:px-6"
          >
            <div class="grid gap-3">
              <p class="text-sm font-bold text-[var(--color-accent)]">{{ job.type }}</p>
              <h1 class="text-3xl leading-tight font-extrabold text-[var(--color-heading)] sm:text-4xl">
                {{ job.title }}
              </h1>
              <p class="text-base font-semibold text-[var(--color-text-muted)]">
                {{ job.company?.name ?? 'Remote hiring team' }}
              </p>
            </div>

            <div class="grid gap-3 sm:grid-cols-3">
              <div class="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] p-3">
                <MapPin class="size-5 text-[var(--color-location)]" aria-hidden="true" />
                <span class="text-sm font-semibold text-[var(--color-text)]">{{ job.location }}</span>
              </div>
              <div class="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] p-3">
                <DollarSign class="size-5 text-[var(--color-accent)]" aria-hidden="true" />
                <span class="text-sm font-semibold text-[var(--color-text)]">{{ job.salary }}</span>
              </div>
              <div class="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] p-3">
                <BriefcaseBusiness class="size-5 text-[var(--color-accent)]" aria-hidden="true" />
                <span class="text-sm font-semibold text-[var(--color-text)]">{{ job.type }}</span>
              </div>
            </div>

            <div class="grid gap-3">
              <h2 class="text-xl font-extrabold text-[var(--color-heading)]">Job Description</h2>
              <p class="text-base leading-7 text-[var(--color-text)]">{{ job.description }}</p>
            </div>

            <div v-if="job.company" class="grid gap-3 border-t border-[var(--color-border)] pt-6">
              <h2 class="text-xl font-extrabold text-[var(--color-heading)]">Company</h2>
              <p class="text-base leading-7 text-[var(--color-text)]">{{ job.company.description }}</p>
              <div class="grid gap-2 text-sm font-semibold text-[var(--color-text)] sm:grid-cols-2">
                <a
                  v-bind:href="`mailto:${job.company.contactEmail}`"
                  class="inline-flex min-w-0 items-center gap-2 text-[var(--color-accent)] hover:underline"
                >
                  <Mail class="size-4 shrink-0" aria-hidden="true" />
                  <span class="truncate">{{ job.company.contactEmail }}</span>
                </a>
                <a
                  v-bind:href="`tel:${job.company.contactPhone}`"
                  class="inline-flex items-center gap-2 text-[var(--color-accent)] hover:underline"
                >
                  <Phone class="size-4 shrink-0" aria-hidden="true" />
                  {{ job.company.contactPhone }}
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </Teleport>
</template>
