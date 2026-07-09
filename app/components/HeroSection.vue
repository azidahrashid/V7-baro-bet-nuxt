<template>
  <section class="hero-section">
    <div class="hero-copy">
      <p class="eyebrow">BAROBET · Public frontend scaffold</p>
      <h1>2만여개 이상의 다양한 게임을 제공하는 BAROBET UI scaffold</h1>
      <p class="hero-description">
        원본 SPA의 공개 화면 구조를 Nuxt 컴포넌트로 재구성했습니다. 실제 로그인, 베팅, 지갑, 결제, 세션 API는 개발용 stub으로 대체되어 있습니다.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#games">게임 보기</a>
        <a class="btn btn-ghost" href="#migration-notes">Migration notes</a>
      </div>
    </div>

    <div class="hero-panel" aria-label="Dashboard preview">
      <div class="panel-header">
        <span>Live board</span>
        <span class="status-pill">stub</span>
      </div>
      <div class="odds-list">
        <div v-for="match in matches" :key="match.title" class="odds-row">
          <span>{{ match.title }}</span>
          <strong>{{ match.value }}</strong>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const matches = [
  { title: '승무패', value: '1.82' },
  { title: '라이브 카지노', value: 'OPEN' },
  { title: '슬롯 게임', value: '20K+' }
]
</script>
