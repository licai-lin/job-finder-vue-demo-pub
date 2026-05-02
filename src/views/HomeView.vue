<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BrowseJobsSection from '@/components/BrowseJobsSection.vue'
import HomeHero from '@/components/HomeHero.vue'
import JobDetailModal from '@/components/JobDetailModal.vue'
import JobCard from '@/components/JobCard.vue'
import { pageSectionClass } from '@/lib/buttonStyles'
import { aiMlJobQuery, mapHimalayasJob, type HimalayasJobsResponse } from '@/lib/himalayasJobs'
import type { JobListing } from '@/lib/types'
import { useRoute, useRouter } from 'vue-router'

withDefaults(
  defineProps<{
    title?: string
    subTitle: string
  }>(),
  {
    title: 'Job Finder',
    subTitle: 'Find the Vue job that fits your skills and needs',
  },
)

const jobs = ref<JobListing[]>([])
const jobsLoadError = ref('')
const isLoadingJobs = ref(false)
const featuredJobsCount = 3
const route = useRoute()
const router = useRouter()
let lockedScrollY = 0
let bodyPosition = ''
let bodyTop = ''
let bodyWidth = ''
let bodyOverflow = ''

const selectedJobId = computed(() => {
  const jobId = route.query.job
  return typeof jobId === 'string' ? jobId : ''
})

const selectedJob = computed(() => {
  if (!selectedJobId.value) {
    return undefined
  }

  return jobs.value.find((job) => job.id === selectedJobId.value)
})

async function loadJobs() {
  jobsLoadError.value = ''
  isLoadingJobs.value = true

  try {
    const searchParams = new URLSearchParams({
      q: aiMlJobQuery,
      sort: 'recent',
      page: '1',
    })
    const response = await fetch(`/api/himalayas/jobs/api/search?${searchParams.toString()}`)

    if (!response.ok) {
      throw new Error(`Himalayas API returned ${response.status}`)
    }

    const data = (await response.json()) as HimalayasJobsResponse
    jobs.value = data.jobs?.slice(0, featuredJobsCount).map(mapHimalayasJob) ?? []
  } catch (error) {
    jobsLoadError.value = 'Unable to load jobs. Please try again later.'
    jobs.value = []
    console.error(error)
  } finally {
    isLoadingJobs.value = false
  }
}

function handleJobSelect(id: string) {
  const selectedJobForStorage = jobs.value.find((job) => job.id === id)

  if (selectedJobForStorage) {
    sessionStorage.setItem('job-finder:selected-job', JSON.stringify(selectedJobForStorage))
  }

  void router.push({
    name: 'home',
    query: {
      ...route.query,
      job: id,
    },
  })
}

function handleCloseJobDetail() {
  const { job, ...query } = route.query

  void job
  void router.replace({
    name: 'home',
    query,
  })
}

function lockBodyScroll() {
  lockedScrollY = window.scrollY
  bodyPosition = document.body.style.position
  bodyTop = document.body.style.top
  bodyWidth = document.body.style.width
  bodyOverflow = document.body.style.overflow
  document.body.style.position = 'fixed'
  document.body.style.top = `-${lockedScrollY}px`
  document.body.style.width = '100%'
  document.body.style.overflow = 'hidden'
}

function unlockBodyScroll() {
  document.body.style.position = bodyPosition
  document.body.style.top = bodyTop
  document.body.style.width = bodyWidth
  document.body.style.overflow = bodyOverflow
  window.scrollTo({ top: lockedScrollY })
}

onMounted(() => {
  void loadJobs()
})

watch(
  selectedJob,
  (job, previousJob) => {
    if (job && !previousJob) {
      lockBodyScroll()
      return
    }

    if (!job && previousJob) {
      unlockBodyScroll()
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (selectedJob.value) {
    unlockBodyScroll()
  }
})
</script>

<template>
  <section v-bind:class="pageSectionClass">
    <HomeHero v-bind:title="title" v-bind:sub-title="subTitle" />

    <div class="w-full grid grid-cols-1 gap-6 md:grid-cols-2">
      <JobCard
        title="For Developers"
        description="Browse our Vue jobs and start your career today"
        action-label="Browse Jobs"
        action-to="/jobs"
      />
      <JobCard
        title="For Employers"
        description="List your job to find the perfect developer for the role"
        action-label="Add Job"
        variant="success"
      />
    </div>

    <div class="grid w-full">
      <BrowseJobsSection
        v-bind:jobs="jobs"
        v-bind:jobs-load-error="jobsLoadError"
        v-bind:is-loading-jobs="isLoadingJobs"
        v-bind:selected-category="aiMlJobQuery"
        jobs-category-label="AI / ML"
        v-bind:uses-live-job-source="true"
        v-on:job-select="handleJobSelect"
      />
    </div>

    <JobDetailModal
      v-if="selectedJob"
      v-bind:job="selectedJob"
      v-on:close="handleCloseJobDetail"
    />
  </section>
</template>
