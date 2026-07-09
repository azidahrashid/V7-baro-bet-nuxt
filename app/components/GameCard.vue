<template>
  <article class="game-card">
    <div class="game-card-art" :aria-label="title">
      <span>{{ initials }}</span>
    </div>
    <div class="game-card-body">
      <p class="game-category">{{ category }}</p>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      <button class="btn btn-card" type="button">Development stub</button>
    </div>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string
  category: string
  description: string
}>()

const initials = computed(() => props.title.slice(0, 2).toUpperCase())
</script>
