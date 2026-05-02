<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    subTitle: string
  }>(),
  {
    title: 'Job Finder',
  },
)
</script>

<template>
  <div id="to-move" class="grid max-w-3xl justify-items-center gap-3">
    <h1
      class="text-[clamp(2rem,7vw,4.25rem)] leading-[0.98] font-extrabold tracking-normal text-[var(--nav-strong)]"
    >
      {{ title }}
    </h1>
    <p class="max-w-2xl text-base leading-7 text-[var(--color-text-muted)] sm:text-lg">
      {{ subTitle }}
    </p>
  </div>
</template>
