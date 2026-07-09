<template>
  <nav class="main-nav" aria-label="Main navigation">
    <NuxtLink v-for="item in items" :key="item.to" :to="item.to" class="nav-link">
      {{ item.label }}
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
const items = [
  { label: '스포츠', to: '/#sports' },
  { label: '카지노', to: '/#casino' },
  { label: '슬롯', to: '/#slots' },
  { label: '가상게임', to: '/#virtual' },
  { label: '이벤트', to: '/#events' }
]
</script>
