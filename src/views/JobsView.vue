<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BrowseJobsSection from '@/components/BrowseJobsSection.vue'
import JobDetailModal from '@/components/JobDetailModal.vue'
import { pageSectionClass } from '@/lib/buttonStyles'
import { aiMlJobQuery, mapHimalayasJob, type HimalayasJobsResponse } from '@/lib/himalayasJobs'
import type { JobListing } from '@/lib/types'
import { useRoute, useRouter } from 'vue-router'

const jobCategories = [
  { label: 'Vue', query: 'vue developer' },
  { label: 'Frontend', query: 'frontend developer' },
  { label: 'Backend', query: 'backend developer' },
  { label: 'Full Stack', query: 'full stack developer' },
  { label: 'DevOps', query: 'devops' },
  { label: 'AI / ML', query: 'machine learning engineer' },
]

const jobs = ref<JobListing[]>([])
const fetchedJobs = ref<JobListing[]>([])
const jobsLoadError = ref('')
const isLoadingJobs = ref(false)
const isLoadingMoreJobs = ref(false)
const selectedCategory = ref(aiMlJobQuery)
const totalJobs = ref(0)
const nextApiPage = ref(1)
let latestRequestId = 0
const jobsPageSize = 6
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

  return (
    fetchedJobs.value.find((job) => job.id === selectedJobId.value) ??
    jobs.value.find((job) => job.id === selectedJobId.value)
  )
})

const hasMoreJobs = computed(() => {
  return usesLiveJobs.value && jobs.value.length > 0 && jobs.value.length < totalJobs.value
})

const usesLiveJobs = computed(() => !jobsLoadError.value)

function appendUniqueJobs(nextJobs: JobListing[]) {
  const existingJobIds = new Set(fetchedJobs.value.map((job) => job.id))
  fetchedJobs.value = [
    ...fetchedJobs.value,
    ...nextJobs.filter((job) => !existingJobIds.has(job.id)),
  ]
}

function showNextJobs() {
  jobs.value = fetchedJobs.value.slice(0, jobs.value.length + jobsPageSize)
}

async function loadJobs(query = selectedCategory.value, append = false) {
  const requestId = latestRequestId + 1
  latestRequestId = requestId
  jobsLoadError.value = ''
  const page = append ? nextApiPage.value : 1

  if (append) {
    isLoadingMoreJobs.value = true
  } else {
    isLoadingJobs.value = true
    totalJobs.value = 0
    fetchedJobs.value = []
    jobs.value = []
    nextApiPage.value = 1
  }

  try {
    const searchParams = new URLSearchParams({
      q: query,
      sort: 'recent',
      page: String(page),
    })
    const url = `/api/himalayas/jobs/api/search?${searchParams.toString()}`
    const response = await fetch(url)

    if (!response.ok) {
      throw new Error(`Himalayas API returned ${response.status}`)
    }

    const data = (await response.json()) as HimalayasJobsResponse

    if (requestId !== latestRequestId) {
      return
    }

    const apiOffset = data.offset ?? (page - 1) * (data.limit ?? 20)
    const nextJobs = data.jobs?.map((job, index) => mapHimalayasJob(job, apiOffset + index)) ?? []
    totalJobs.value = data.totalCount ?? fetchedJobs.value.length + nextJobs.length
    appendUniqueJobs(nextJobs)
    nextApiPage.value = page + 1

    showNextJobs()
  } catch (error) {
    if (requestId !== latestRequestId) {
      return
    }

    jobsLoadError.value = append
      ? 'Unable to load more jobs. Please try again.'
      : 'Unable to load current jobs. Please try again later.'

    console.error(error)
  } finally {
    if (requestId === latestRequestId) {
      isLoadingJobs.value = false
      isLoadingMoreJobs.value = false
    }
  }
}

function handleCategoryChange(query: string) {
  selectedCategory.value = query
  void loadJobs(query, false)
}

function handleLoadMore() {
  if (isLoadingMoreJobs.value || !hasMoreJobs.value) {
    return
  }

  if (jobs.value.length < fetchedJobs.value.length) {
    showNextJobs()
    return
  }

  void loadJobs(selectedCategory.value, true)
}

function handleJobSelect(id: string) {
  const selectedJobForStorage = fetchedJobs.value.find((job) => job.id === id) ?? jobs.value.find((job) => job.id === id)

  if (selectedJobForStorage) {
    sessionStorage.setItem('job-finder:selected-job', JSON.stringify(selectedJobForStorage))
  }

  void router.push({
    name: 'jobs',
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
    name: 'jobs',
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
    <div class="grid w-full">
      <BrowseJobsSection
        v-bind:job-categories="jobCategories"
        v-bind:jobs="jobs"
        v-bind:jobs-load-error="jobsLoadError"
        v-bind:is-loading-jobs="isLoadingJobs"
        v-bind:is-loading-more-jobs="isLoadingMoreJobs"
        v-bind:selected-category="selectedCategory"
        v-bind:uses-live-job-source="true"
        v-bind:has-more-jobs="hasMoreJobs"
        v-on:category-change="handleCategoryChange"
        v-on:job-select="handleJobSelect"
        v-on:load-more="handleLoadMore"
      />
    </div>

    <JobDetailModal
      v-if="selectedJob"
      v-bind:job="selectedJob"
      v-on:close="handleCloseJobDetail"
    />
  </section>
</template>
