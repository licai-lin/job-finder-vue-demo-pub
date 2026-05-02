<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowLeft, BriefcaseBusiness, DollarSign, Mail, MapPin, Phone } from 'lucide-vue-next'
import { pageSectionClass } from '@/lib/buttonStyles'
import type { JobListing } from '@/lib/types'

const route = useRoute()
const selectedJobId = computed(() => String(route.params.id ?? ''))

function getStoredJob(): JobListing | null {
  const storedJob = sessionStorage.getItem('job-finder:selected-job')

  if (!storedJob) {
    return null
  }

  try {
    return JSON.parse(storedJob) as JobListing
  } catch {
    return null
  }
}

const job = computed<JobListing | undefined>(() => {
  const storedJob = getStoredJob()
  return storedJob?.id === selectedJobId.value ? storedJob : undefined
})

const companyName = computed(() => job.value?.company?.name ?? 'Remote hiring team')
</script>

<template>
  <section v-bind:class="pageSectionClass">
    <div class="grid w-full gap-6 text-left">
      <RouterLink
        to="/jobs"
        class="inline-flex w-fit items-center gap-2 text-sm font-bold text-[var(--color-accent)] hover:underline"
      >
        <ArrowLeft class="size-4" aria-hidden="true" />
        Back to jobs
      </RouterLink>

      <article
        v-if="job"
        class="grid gap-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-background-soft)] px-4 py-8 shadow-[var(--shadow-card)] sm:px-6"
      >
        <div class="grid gap-3">
          <p class="text-sm font-bold text-[var(--color-accent)]">{{ job.type }}</p>
          <h1 class="text-3xl leading-tight font-extrabold text-[var(--color-heading)] sm:text-4xl">
            {{ job.title }}
          </h1>
          <p class="text-base font-semibold text-[var(--color-text-muted)]">{{ companyName }}</p>
        </div>

        <div class="grid gap-3 sm:grid-cols-3">
          <div
            class="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] p-3"
          >
            <MapPin class="size-5 text-[var(--color-location)]" aria-hidden="true" />
            <span class="text-sm font-semibold text-[var(--color-text)]">{{ job.location }}</span>
          </div>
          <div
            class="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] p-3"
          >
            <DollarSign class="size-5 text-[var(--color-accent)]" aria-hidden="true" />
            <span class="text-sm font-semibold text-[var(--color-text)]">{{ job.salary }}</span>
          </div>
          <div
            class="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] p-3"
          >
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
              class="inline-flex items-center gap-2 text-[var(--color-accent)] hover:underline"
            >
              <Mail class="size-4" aria-hidden="true" />
              {{ job.company.contactEmail }}
            </a>
            <a
              v-bind:href="`tel:${job.company.contactPhone}`"
              class="inline-flex items-center gap-2 text-[var(--color-accent)] hover:underline"
            >
              <Phone class="size-4" aria-hidden="true" />
              {{ job.company.contactPhone }}
            </a>
          </div>
        </div>
      </article>

      <div
        v-else
        class="grid gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-background-soft)] px-4 py-8 text-center sm:px-6"
      >
        <h1 class="text-3xl font-extrabold text-[var(--color-heading)]">Job not found</h1>
        <p class="text-base text-[var(--color-text-muted)]">
          This listing is no longer available in the current view.
        </p>
        <RouterLink
          to="/jobs"
          class="detail-primary-link mx-auto rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-bold transition-colors hover:bg-[color-mix(in_srgb,var(--color-accent)_86%,black)]"
        >
          Browse Jobs
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.detail-primary-link {
  color: var(--color-accent-contrast);
}
</style>
