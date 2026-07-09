<template>
  <section id="games" class="content-section">
    <div class="section-heading">
      <p class="eyebrow">게임 카테고리</p>
      <h2>Public UI sections</h2>
      <p>Search-indexed routes show sports, games, virtual games, login, registration, event, and betting slip text. These are represented here as safe frontend-only modules.</p>
    </div>

    <div class="game-grid">
      <GameCard v-for="game in games" :key="game.title" v-bind="game" />
    </div>
  </section>
</template>

<script setup lang="ts">
const games = [
  { title: 'Sports Prematch', category: 'Sports', description: '승무패, league sorting, and prematch board layout placeholder.' },
  { title: 'Live Casino', category: 'Casino', description: 'Casino lobby card system with no provider API integration.' },
  { title: 'Slots', category: 'Games', description: 'Grid-based game catalogue scaffold for visual migration work.' },
  { title: 'Bet365 Virtual', category: 'Virtual', description: 'Virtual game route placeholder based on public indexed path.' },
  { title: 'Ntry', category: 'Mini game', description: 'Mini-game module placeholder without session or wallet logic.' },
  { title: 'Events', category: 'Promotion', description: 'Promotion/event card layout for static content management.' }
]
</script>
