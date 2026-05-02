import type { JobListing } from '@/lib/types'

export const aiMlJobQuery = 'machine learning engineer'

export type HimalayasJob = {
  title?: string
  excerpt?: string
  employmentType?: string
  minSalary?: number | null
  maxSalary?: number | null
  currency?: string | null
  locationRestrictions?: (
    | string
    | {
        name?: string
      }
  )[]
  guid?: string
}

export type HimalayasJobsResponse = {
  jobs?: HimalayasJob[]
  limit?: number
  offset?: number
  totalCount?: number
}

function formatSalary(job: HimalayasJob) {
  const currency = job.currency ?? 'USD'

  if (job.minSalary && job.maxSalary) {
    return `${currency} ${job.minSalary.toLocaleString()} - ${job.maxSalary.toLocaleString()}`
  }

  if (job.minSalary) {
    return `${currency} ${job.minSalary.toLocaleString()}+`
  }

  if (job.maxSalary) {
    return `Up to ${currency} ${job.maxSalary.toLocaleString()}`
  }

  return 'Salary not listed'
}

function formatLocation(job: HimalayasJob) {
  if (!job.locationRestrictions?.length) {
    return 'Worldwide'
  }

  const locations = job.locationRestrictions
    .map((location) => (typeof location === 'string' ? location : location.name))
    .filter((location): location is string => Boolean(location))
    .join(', ')

  return locations || 'Worldwide'
}

export function mapHimalayasJob(job: HimalayasJob, index: number): JobListing {
  return {
    id: job.guid ?? `${job.title ?? 'job'}-${index}`,
    type: job.employmentType ?? 'Remote',
    title: job.title ?? 'Remote IT role',
    description: job.excerpt ?? 'Read the full role details on Himalayas.',
    salary: formatSalary(job),
    location: formatLocation(job),
  }
}
