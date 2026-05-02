<script setup lang="ts">
import { computed } from 'vue'
import JobListingCard from '@/components/JobListingCard.vue'
import { gridListSectionClass } from '@/lib/buttonStyles'
import type { JobListing } from '@/lib/types'

const props = defineProps<{
  jobs: JobListing[]
  jobCategories?: {
    label: string
    query: string
  }[]
  jobsLoadError: string
  isLoadingJobs: boolean
  selectedCategory?: string
  jobsCategoryLabel?: string
  usesLiveJobSource?: boolean
  hasMoreJobs?: boolean
  isLoadingMoreJobs?: boolean
}>()

const emit = defineEmits<{
  categoryChange: [query: string]
  jobSelect: [id: string]
  loadMore: []
}>()

const selectedCategoryLabel = computed(() => {
  if (props.jobsCategoryLabel) {
    return props.jobsCategoryLabel
  }

  return props.jobCategories?.find((category) => category.query === props.selectedCategory)?.label ?? 'Vue'
})

function handleCategoryChange(event: Event) {
  emit('categoryChange', (event.target as HTMLSelectElement).value)
}

function handleLoadMore() {
  emit('loadMore')
}

function handleJobSelect(id: string) {
  emit('jobSelect', id)
}
</script>

<template>
  <section v-bind:class="gridListSectionClass">
    <div class="grid gap-4 text-center md:grid-cols-[1fr_auto] md:items-end md:text-left">
      <div class="grid gap-2">
        <h2 class="text-3xl font-extrabold text-[var(--color-accent)]">Browse Jobs</h2>
        <p v-if="usesLiveJobSource" class="text-sm font-medium text-[var(--color-text-muted)]">
          Current remote IT roles sourced from
          <a
            href="https://himalayas.app"
            target="_blank"
            rel="noreferrer"
            class="font-bold text-[var(--color-accent)] underline-offset-4 hover:underline"
          >
            Himalayas
          </a>
        </p>
        <p v-else class="text-sm font-medium text-[var(--color-text-muted)]">Featured Vue roles from demo data</p>
      </div>

      <label v-if="jobCategories?.length" class="grid gap-2 text-left text-sm font-bold text-[var(--color-heading)]">
        Category
        <select
          v-bind:value="selectedCategory"
          class="min-h-11 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] px-3 py-2 text-sm font-semibold text-[var(--color-text)] shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          v-on:change="handleCategoryChange"
        >
          <option v-for="category in jobCategories" v-bind:key="category.query" v-bind:value="category.query">
            {{ category.label }}
          </option>
        </select>
      </label>
    </div>

    <div
      v-if="isLoadingJobs"
      class="flex items-center justify-center gap-3 rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] px-4 py-6 text-center font-semibold text-[var(--color-text)]"
      aria-live="polite"
      aria-busy="true"
    >
      <span
        class="size-5 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-accent)]"
        aria-hidden="true"
      ></span>
      <span>Loading {{ selectedCategoryLabel }} jobs...</span>
    </div>

    <div
      v-if="!isLoadingJobs && jobsLoadError"
      class="rounded-md border border-[color-mix(in_srgb,var(--color-danger)_42%,transparent)] bg-[var(--color-danger-background)] px-4 py-6 text-center font-semibold text-[var(--color-danger)]"
      role="status"
    >
      {{ jobsLoadError }}
    </div>

    <p
      v-if="!isLoadingJobs && !jobsLoadError && !jobs.length"
      class="rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] px-4 py-6 text-center font-semibold text-[var(--color-text)]"
    >
      No {{ selectedCategoryLabel }} jobs found right now.
    </p>

    <div v-if="!isLoadingJobs && jobs.length" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <JobListingCard
        v-for="job in jobs"
        v-bind:key="job.id"
        v-bind:id="job.id"
        v-bind:type="job.type"
        v-bind:title="job.title"
        v-bind:description="job.description"
        v-bind:salary="job.salary"
        v-bind:location="job.location"
        v-bind:company="job.company"
        v-on:read-more="handleJobSelect"
      />
    </div>

    <button
      v-if="!isLoadingJobs && hasMoreJobs"
      type="button"
      class="mx-auto w-full rounded-md border border-[var(--color-border)] bg-[var(--surface-raised)] px-5 py-3 text-sm font-bold text-[var(--color-heading)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] sm:w-auto sm:px-4 sm:py-2"
      v-bind:disabled="isLoadingMoreJobs"
      v-on:click="handleLoadMore"
    >
      {{ isLoadingMoreJobs ? 'Loading more jobs...' : 'Load More' }}
    </button>
  </section>
</template>
