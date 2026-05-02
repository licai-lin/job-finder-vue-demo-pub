export enum Status {
  ACTIVE = 'active',
  PENDING = 'pending',
  INACTIVE = 'inactive',
}

export type JobCompany = {
  name: string
  description: string
  contactEmail: string
  contactPhone: string
}

export type JobListing = {
  id: string
  type: string
  title: string
  description: string
  salary: string
  location: string
  company?: JobCompany
}
