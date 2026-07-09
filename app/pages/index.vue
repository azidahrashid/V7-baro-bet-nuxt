<template>
  <div>
    <HeroSection />

    <section id="migration-notes" class="notice-strip">
      <strong>Migration status:</strong>
      The public endpoint initially exposes a loading shell, so runtime DOM/CSS must be captured with Playwright in a browser session. Run <code>npm run extract</code>, then <code>npm run clean-css</code> to replace this scaffold CSS with extracted runtime CSS.
    </section>

    <div class="page-layout">
      <GameGrid />
      <BettingStub />
    </div>

    <section id="events" class="content-section events-section">
      <div class="section-heading">
        <p class="eyebrow">이벤트</p>
        <h2>Frontend-only promotional area</h2>
        <p>Use this area for static campaign banners, notices, and legal copy controlled by your own CMS or repository.</p>
      </div>
    </section>
  </div>
</template>
