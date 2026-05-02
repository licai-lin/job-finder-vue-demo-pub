<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const props = withDefaults(
  defineProps<{
    title: string
    description: string
    actionLabel: string
    actionTo?: string
    variant?: 'default' | 'success'
  }>(),
  {
    actionTo: '',
    variant: 'default',
  },
)

function handleActionClick() {
  if (props.actionTo) {
    void router.push(props.actionTo)
  }
}
</script>

<template>
  <article
    class="job-card grid gap-4 rounded-sm border p-5 text-left shadow-[var(--shadow-card)]"
    v-bind:class="variant === 'success' ? 'job-card--success' : 'job-card--default'"
  >
    <div class="grid gap-2">
      <h2 class="text-xl leading-tight font-extrabold text-[var(--color-heading)]">{{ title }}</h2>
      <p class="max-w-md text-base leading-6 text-[var(--color-text-muted)]">{{ description }}</p>
    </div>

    <button
      type="button"
      class="w-fit rounded-md px-4 py-2 text-sm font-semibold transition-colors"
      v-bind:class="
        variant === 'success'
          ? 'bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[color-mix(in_srgb,var(--color-accent)_86%,black)]'
          : 'bg-[var(--foreground)] text-[var(--background)] hover:opacity-85'
      "
      v-on:click="handleActionClick"
    >
      {{ actionLabel }}
    </button>
  </article>
</template>

<style scoped>
.job-card {
  border-color: var(--color-border);
  transition:
    background-color 0.3s,
    border-color 0.3s,
    color 0.3s;
}

.job-card--default {
  background: var(--surface-raised);
}

.job-card--success {
  background: color-mix(in srgb, var(--color-accent) 16%, var(--surface));
  border-color: color-mix(in srgb, var(--color-accent) 38%, var(--color-border));
}
</style>
