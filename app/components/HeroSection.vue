<template>
  <section class="hero-section">
    <div class="hero-copy">
      <p class="eyebrow">BAROBET · DARK GAMING UI</p>
      <h1>2만여개 이상의 다양한 게임을 제공하는 BAROBET</h1>
      <p class="hero-description">
        원본 공개 검색 정보의 한국어 구조와 어두운 골드 계열 게이밍 톤을 기준으로 재구성한 Nuxt 프론트엔드입니다.
        모든 버튼과 폼은 안전한 데모 동작만 수행합니다.
      </p>
      <div class="hero-actions">
        <button class="btn btn-register" type="button" @click="openRegister">신규회원가입</button>
        <button class="btn btn-login" type="button" @click="openLogin">로그인</button>
      </div>
    </div>

    <div class="hero-visual" aria-label="BAROBET visual panel">
      <div class="hero-orb">
        <img src="~/assets/images/barobet-mark.svg" alt="" />
      </div>
      <div class="hero-ticket hero-ticket--top">
        <span>SPORTS</span>
        <strong>승무패</strong>
      </div>
      <div class="hero-ticket hero-ticket--bottom">
        <span>GAMES</span>
        <strong>20K+</strong>
      </div>
    </div>

    <aside class="quick-login-card" aria-label="Demo login panel">
      <div class="quick-login-header">
        <span>MEMBER LOGIN</span>
        <strong>BARO</strong>
      </div>
      <button class="quick-input" type="button" @click="openLogin">아이디</button>
      <button class="quick-input" type="button" @click="openLogin">비밀번호</button>
      <button class="btn btn-register btn-full" type="button" @click="openLogin">로그인</button>
      <button class="btn btn-login btn-full" type="button" @click="openRegister">아직 회원이 아니신가요? 신규회원가입</button>
    </aside>
  </section>
</template>

<script setup lang="ts">
const { openLogin, openRegister } = useDemoUi()
</script>
