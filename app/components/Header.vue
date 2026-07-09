<template>
  <header class="site-header">
    <div class="header-topline">
      <div class="header-inner header-inner--top">
        <p class="topline-copy">BAROBET · 2만여개 이상의 다양한 게임을 제공하는 프론트엔드 데모</p>
        <div class="topline-actions" aria-label="Utility links">
          <NuxtLink v-for="item in utilityLinks" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink>
          <button type="button" class="language-chip" aria-pressed="true">KO</button>
          <button type="button" class="language-chip">EN</button>
        </div>
      </div>
    </div>

    <div class="header-inner header-inner--main">
      <NuxtLink class="brand" to="/" aria-label="BAROBET home">
        <img src="~/assets/images/barobet-logo.svg" alt="BAROBET" class="brand-logo" />
      </NuxtLink>

      <NavigationMenu class="desktop-nav" />

      <div class="header-actions desktop-actions">
        <button class="btn btn-login" type="button" @click="openLogin">로그인</button>
        <button class="btn btn-register" type="button" @click="openRegister">신규회원가입</button>
      </div>

      <button class="mobile-toggle" type="button" :aria-expanded="mobileOpen" aria-controls="mobile-menu" @click="mobileOpen = !mobileOpen">
        <span />
        <span />
        <span />
        <strong>MENU</strong>
      </button>
    </div>

    <Transition name="slide-fade">
      <div v-if="mobileOpen" id="mobile-menu" class="mobile-menu">
        <NavigationMenu mobile @navigate="mobileOpen = false" />
        <div class="mobile-menu-actions">
          <button class="btn btn-login" type="button" @click="handleMobileLogin">로그인</button>
          <button class="btn btn-register" type="button" @click="handleMobileRegister">신규회원가입</button>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const mobileOpen = ref(false)
const { openLogin, openRegister } = useDemoUi()

const utilityLinks = [
  { label: '공지사항', to: '/notice' },
  { label: '고객센터', to: '/support' },
  { label: '이벤트', to: '/event' }
]

function handleMobileLogin() {
  mobileOpen.value = false
  openLogin()
}

function handleMobileRegister() {
  mobileOpen.value = false
  openRegister()
}
</script>
