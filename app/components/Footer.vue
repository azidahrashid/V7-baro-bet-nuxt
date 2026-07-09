<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <section class="footer-brand">
        <img src="~/assets/images/barobet-logo.svg" alt="BAROBET" />
        <p>
          BAROBET 프론트엔드 재현 프로젝트입니다. 실제 도박, 결제, 입출금, 지갑, 사용자 계정, 베팅 제출 및 백엔드 연동은 포함하지 않았습니다.
        </p>
      </section>

      <section class="footer-columns" aria-label="Footer navigation">
        <div>
          <h2>MENU</h2>
          <NuxtLink to="/sports/prematch">스포츠</NuxtLink>
          <NuxtLink to="/casino">카지노</NuxtLink>
          <NuxtLink to="/slot">슬롯</NuxtLink>
        </div>
        <div>
          <h2>GAME</h2>
          <NuxtLink to="/games/ntry">미니게임</NuxtLink>
          <NuxtLink to="/games/bet365virtual">가상게임</NuxtLink>
          <NuxtLink to="/games">게임 전체</NuxtLink>
        </div>
        <div>
          <h2>INFO</h2>
          <NuxtLink to="/event">이벤트</NuxtLink>
          <NuxtLink to="/notice">공지사항</NuxtLink>
          <NuxtLink to="/support">고객센터</NuxtLink>
        </div>
      </section>

      <section class="footer-disclaimer">
        <p>
          본 저장소의 화면은 개발·테스트 목적의 정적 UI 재현물입니다. 원본 사이트의 비공개 자산, 인증정보, API, 결제/입출금 로직, 실제 베팅 기능을 포함하지 않습니다.
        </p>
        <p class="copyright">Copyright © 2026 BAROBET Frontend Recreation. All demo interactions are frontend-only.</p>
      </section>
    </div>
  </footer>
</template>
