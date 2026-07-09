<template>
  <header class="site-header">
    <NuxtLink class="brand" to="/" aria-label="BAROBET home">
      <span class="brand-mark">B</span>
      <span class="brand-text">BAROBET</span>
    </NuxtLink>

    <NavigationMenu />

    <div class="header-actions">
      <button class="btn btn-ghost" type="button" @click="showLogin = !showLogin">로그인</button>
      <button class="btn btn-primary" type="button">신규회원가입</button>
    </div>
  </header>

  <LoginStub v-if="showLogin" @close="showLogin = false" />
</template>

<script setup lang="ts">
const showLogin = ref(false)
</script>
