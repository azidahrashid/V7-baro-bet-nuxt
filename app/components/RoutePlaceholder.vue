<template>
  <section class="route-placeholder">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>
    <NuxtLink class="btn btn-primary" to="/">Back to scaffold home</NuxtLink>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  description: string
}>()
</script>
