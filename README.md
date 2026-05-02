# Job Finder Vue Demo

Job Finder Vue Demo is a small Vue learning project for people who are new to Vue.

The app looks like a simple job board. You can browse job listings, switch job
categories, open job details, navigate between pages, and change the site theme.
The goal is not to be a full production job platform. The goal is to show common
Vue ideas in a real, beginner-friendly app.

## What This App Shows

- A home page with a hero section and featured jobs.
- A jobs page with category filtering.
- Live remote job data from Himalayas through the Vite development proxy.
- Reusable job cards.
- A job detail modal opened from the home and jobs pages.
- A separate job detail route at `/jobs/:id`.
- A responsive header with navigation links.
- A light, dark, and system theme selector.
- Vue Router page navigation without a full browser reload.

## What Beginners Can Learn

This project is useful if you want to understand how a Vue app is put together.

You can learn:

- How a Vue app starts in `src/main.ts`.
- How the root component `src/App.vue` wraps every page.
- How Vue Router decides which page component to show.
- How single-file components use `<script setup>`, `<template>`, and optional styles.
- How `ref` stores reactive state.
- How `computed` creates values from other state.
- How `onMounted` runs code when a component appears.
- How `watch` reacts when a value changes.
- How `defineProps` receives data from a parent component.
- How `defineEmits` sends events back to a parent component.
- How `v-bind` passes dynamic values into elements and components.
- How `v-on` listens for clicks, changes, and custom component events.
- How `v-if` conditionally shows content.
- How `v-for` renders lists.
- How TypeScript types describe app data.
- How global CSS variables and Tailwind CSS utilities style the UI.

## Requirements

Install Node.js before running the project.

This project expects:

```txt
^20.19.0 || >=22.12.0
```

Check your Node.js version:

```sh
node --version
```

## Getting Started

Install dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Open the app in your browser:

```txt
http://localhost:3000
```

The app uses live job data during development. In `vite.config.ts`, requests that
start with `/api/himalayas` are proxied to:

```txt
https://himalayas.app
```

If the live request fails, the jobs page shows a red error message and keeps the
job list empty until the request works again.

## Useful Commands

Run the development server:

```sh
npm run dev
```

Build the app for production:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

Run unit tests:

```sh
npm run test:unit
```

Run linting:

```sh
npm run lint
```

Format source files:

```sh
npm run format
```

## Project Structure

```txt
.
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   └── favicon.ico
└── src/
    ├── main.ts
    ├── App.vue
    ├── App.css
    ├── assets/
    │   ├── base.css
    │   ├── main.css
    │   └── logo.svg
    ├── components/
    │   ├── AppHeader.vue
    │   ├── BrowseJobsSection.vue
    │   ├── HomeHero.vue
    │   ├── JobCard.vue
    │   ├── JobDetailModal.vue
    │   ├── JobListingCard.vue
    │   ├── ThemeMenu.vue
    │   ├── TheWelcome.vue
    │   ├── WelcomeItem.vue
    │   └── icons/
    ├── lib/
    │   ├── buttonStyles.ts
    │   ├── himalayasJobs.ts
    │   └── types.ts
    ├── router/
    │   ├── index.ts
    │   └── routes.ts
    └── views/
        ├── HomeView.vue
        ├── JobsView.vue
        ├── JobDetailView.vue
        └── OtherView.vue
```

## Recommended Reading Order

If you are new to Vue, read the files in this order:

1. `index.html`
2. `src/main.ts`
3. `src/App.vue`
4. `src/router/routes.ts`
5. `src/components/AppHeader.vue`
6. `src/views/HomeView.vue`
7. `src/components/BrowseJobsSection.vue`
8. `src/components/JobListingCard.vue`
9. `src/views/JobsView.vue`
10. `src/components/JobDetailModal.vue`
11. `src/views/JobDetailView.vue`
12. `src/components/ThemeMenu.vue`

This order follows the app from startup, to layout, to routing, to page
components, to reusable UI pieces.

## How The App Starts

The browser first opens `index.html`.

Inside `index.html`, there is a root element:

```html
<div id="app"></div>
```

Vue uses that element as the place where the app appears.

Then `src/main.ts` runs:

```ts
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')
```

In simple words:

```txt
index.html -> src/main.ts -> src/App.vue -> current route page
```

## Important Files Explained

### `src/main.ts`

This is the entry file for the Vue app.

It does three important things:

- Imports global styles from `src/assets/main.css`.
- Creates the Vue app from `App.vue`.
- Installs Vue Router with `app.use(router)`.
- Mounts the app into the `#app` element.

### `src/App.vue`

This is the root component.

It contains layout shared by every page:

- The site header.
- The main content area.
- `<RouterView />`.

`<RouterView />` is a placeholder from Vue Router. Vue Router replaces it with
the correct page component for the current URL.

### `src/router/routes.ts`

This file defines the app pages.

Current routes:

```txt
/          -> HomeView.vue
/jobs      -> JobsView.vue
/jobs/:id  -> JobDetailView.vue
/other     -> OtherView.vue
```

The `:id` part in `/jobs/:id` is a route parameter. It lets one page show
different job details depending on the job id in the URL.

### `src/router/index.ts`

This file creates the router:

- `createRouter()` creates the router object.
- `createWebHistory()` uses normal-looking browser URLs.
- The `routes` array tells Vue Router which component belongs to each path.

### `src/components/AppHeader.vue`

This component renders the top navigation.

It shows:

- The app name.
- Links to Home, Jobs, and Other.
- A mobile menu button.
- The theme selector.

Beginner concepts in this file:

- `ref(false)` stores whether the mobile menu is open.
- `v-for` renders each navigation link.
- `RouterLink` creates Vue Router links.
- `:class` switches CSS classes based on active route state.
- `@click` runs code when a link or button is clicked.

### `src/views/HomeView.vue`

This is the home page.

It shows:

- The home hero.
- Two action cards.
- A small list of featured jobs.
- A job detail modal when a job is selected.

Beginner concepts in this file:

- `ref` stores jobs, loading state, and errors.
- `computed` reads the selected job id from the URL query string.
- `onMounted` loads jobs when the page appears.
- `watch` locks and unlocks body scroll when the modal opens or closes.
- `router.push()` updates the URL when a job is selected.
- Props pass data into child components.
- Events from child components tell the parent what happened.

### `src/views/JobsView.vue`

This is the main jobs page.

It shows:

- Job category options.
- Live jobs for the selected category.
- A loading state.
- An error state.
- A Load More button.
- A job detail modal.

This is the best file to study when you want to learn how a page manages state.

Important state in this file:

- `jobs`: the jobs currently shown on the page.
- `fetchedJobs`: jobs already loaded from the API.
- `jobsLoadError`: message shown when loading fails.
- `isLoadingJobs`: true while the first page of jobs is loading.
- `isLoadingMoreJobs`: true while more jobs are loading.
- `selectedCategory`: the current category query.
- `totalJobs`: the total number of jobs reported by the API.
- `nextApiPage`: the next API page to request.

### `src/components/BrowseJobsSection.vue`

This component displays the job browsing UI.

It receives data through props:

- `jobs`
- `jobCategories`
- `jobsLoadError`
- `isLoadingJobs`
- `selectedCategory`
- `hasMoreJobs`
- `isLoadingMoreJobs`

It sends events to the parent:

- `categoryChange`
- `jobSelect`
- `loadMore`

This is an important Vue pattern:

```txt
Parent owns the data.
Child displays the data.
Child emits events when the user does something.
Parent updates the data.
```

### `src/components/JobListingCard.vue`

This component displays one job card.

It receives job fields as props:

- `id`
- `type`
- `title`
- `description`
- `salary`
- `location`
- `company`

When the user clicks Read More, the component emits:

```txt
readMore
```

The parent page decides what to do next.

### `src/components/JobDetailModal.vue`

This component shows job details in a modal.

It uses:

- `defineProps` to receive the selected job.
- `defineEmits` to send a `close` event.
- `Teleport` to render the modal directly inside the document body.
- `onMounted` and `onBeforeUnmount` to add and remove the Escape key listener.
- `@click.self` to close the modal only when the backdrop is clicked.

### `src/views/JobDetailView.vue`

This page shows job details at a real URL:

```txt
/jobs/:id
```

It reads the selected live API job from `sessionStorage`, which is populated
before navigating from the jobs list.

### `src/components/ThemeMenu.vue`

This component controls the theme.

It supports:

- `system`
- `light`
- `dark`

It stores the choice in `localStorage` using this key:

```txt
theme-preference
```

It applies the theme by setting a `data-theme` attribute on the `<html>`
element.

### `src/lib/himalayasJobs.ts`

This file contains helper code for live job data.

It:

- Defines the shape of the Himalayas API response.
- Converts API jobs into the app's `JobListing` shape.
- Formats salary text.
- Formats location text.

This keeps API-specific logic out of the Vue components.

### `src/lib/types.ts`

This file contains shared TypeScript types.

The most important type is:

```ts
export type JobListing = {
  id: string
  type: string
  title: string
  description: string
  salary: string
  location: string
  company?: JobCompany
}
```

Components can use this type so they agree on what a job listing looks like.

## Vue Concepts In This App

### Components

Vue apps are built from components.

Examples:

- `AppHeader.vue` is the header.
- `HomeHero.vue` is the home page hero.
- `JobListingCard.vue` is one job card.
- `BrowseJobsSection.vue` is the jobs list section.

Each component is responsible for one part of the screen.

### Props

Props pass data from a parent component to a child component.

Example from `HomeView.vue`:

```vue
<HomeHero v-bind:title="title" v-bind:sub-title="subTitle" />
```

Short syntax is also common:

```vue
<HomeHero :title="title" :sub-title="subTitle" />
```

Both examples mean the same thing.

### Events

Events let a child component tell its parent that something happened.

Example:

```vue
<BrowseJobsSection v-on:job-select="handleJobSelect" />
```

Short syntax:

```vue
<BrowseJobsSection @job-select="handleJobSelect" />
```

In this app, the job list component does not directly change the route. It emits
an event, and the page component decides what to do.

### Reactive State

`ref` creates reactive state.

Example:

```ts
const jobs = ref<JobListing[]>([])
```

When `jobs.value` changes, Vue updates the page automatically.

### Computed Values

`computed` creates a value based on other reactive values.

Example:

```ts
const selectedJob = computed(() => {
  return jobs.value.find((job) => job.id === selectedJobId.value)
})
```

When `jobs` or `selectedJobId` changes, `selectedJob` updates too.

### Lifecycle Hooks

`onMounted` runs after the component appears on the page.

This app uses it to load jobs:

```ts
onMounted(() => {
  void loadJobs()
})
```

`onBeforeUnmount` runs before a component is removed. The modal uses it to remove
the Escape key listener.

### Routing

Vue Router lets the app show different pages without fully refreshing the
browser.

Examples:

- Clicking Jobs changes the URL to `/jobs`.
- Opening a job modal adds `?job=...` to the URL.
- Opening `/jobs/1` shows the detail page for job `1`.

### Styling

This app uses a mix of:

- Tailwind CSS utility classes in templates.
- Global CSS variables in `src/assets/base.css`.
- Component-scoped CSS where a component needs its own styles.

Theme colors are controlled with CSS variables, so changing the theme updates the
whole app consistently.

## Small Practice Ideas

Try these changes when you are learning:

1. Change the app title in `src/components/AppHeader.vue`.
2. Add a new category in `src/views/JobsView.vue`.
3. Change the number of featured jobs in `src/views/HomeView.vue`.
4. Add another field to `JobListing` in `src/lib/types.ts`.
5. Display that new field in `JobListingCard.vue`.
6. Change theme colors in `src/assets/base.css`.
7. Add a new route in `src/router/routes.ts`.

## Notes For New Vue Developers

- Start with the template first. It shows what the user sees.
- Then read the `<script setup>` block. It shows the data and functions used by
  the template.
- Follow props downward from parent to child.
- Follow emitted events upward from child to parent.
- Look for `ref` when you want to find state that can change.
- Look for `computed` when you want to find state derived from other state.
- Look for `onMounted` when you want to find code that runs after the page loads.

That is the main mental model for this demo:

```txt
state -> template -> user action -> event/function -> state changes -> template updates
```
