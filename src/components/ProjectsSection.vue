<template>
  <section class="projects">

    <div class="proj-header">
      <span class="section-tag">03 — Projects</span>
      <h2 class="section-title">Things I've<br>Built</h2>
    </div>

    <div class="row q-col-gutter-md">

      <!-- PROJECT 1 — FEATURED WIDE -->
      <div class="col-12">
        <div class="proj-card featured">
          <div class="row items-center justify-between">
            <div class="proj-num">001</div>
            <div class="row q-gutter-xs">
              <a href="#" class="proj-link" target="_blank">Live </a>
              <a href="#" class="proj-link" target="_blank">GitHub </a>
            </div>
          </div>
          <div class="proj-type">Web App</div>
          <h3 class="proj-title">Portfolio web</h3>
          <p class="proj-desc">A personal portfolio website built to establish my professional online presence and showcase my full-stack development capabilities.
            Built to demonstrate my ability to design and build modern, responsive web applications from the ground up.</p>
          <div class="row q-gutter-xs q-mt-sm">
            <span class="tag">Vue 3</span>
            <span class="tag">Quasar</span>
            <span class="tag">CSS</span>
          </div>
        </div>
      </div>

      <!-- PROJECT 2 -->
      <div class="col-12 col-md-6">
        <div class="proj-card">
          <div class="row items-center justify-between">
            <div class="proj-num">002</div>
            <div class="row q-gutter-xs">
              <a href="https://israelidev.github.io/ALT-Canada-training-language/fr/index.html" class="proj-link" target="_blank">Live </a>
              <a href="https://github.com/israelidev/ALT-Canada-training-language" class="proj-link" target="_blank">GitHub </a>
            </div>
          </div>
          <div class="proj-type">E-learning</div>
          <h3 class="proj-title">ALT Canada Training Language</h3>
          <p class="proj-desc">A bilingual (EN/FR) web platform for a Canadian language school in Ottawa, offering online French, English, Spanish, and Chinese courses for public and private sector professionals.</p>
          <div class="row q-gutter-xs q-mt-sm">
            <span class="tag">HTML</span>
            <span class="tag">JavaScript</span>
            <span class="tag">CSS</span>
          </div>
        </div>
      </div>

      <!-- PROJECT 3 -->
      <div class="col-12 col-md-6">
        <div class="proj-card">
          <div class="row items-center justify-between">
            <div class="proj-num">003</div>
            <div class="row q-gutter-xs">
              <a href="https://israelidev.github.io/RITA-SALON/" class="proj-link" target="_blank">Live </a>
              <a href="#" class="proj-link" target="_blank">GitHub </a>
            </div>
          </div>
          <div class="proj-type">Web App</div>
          <h3 class="proj-title">Rita Salon Booking</h3>
          <p class="proj-desc">A salon booking web app designed for Rita Salon — allowing clients to browse services and book appointments online easily.</p>
          <div class="row q-gutter-xs q-mt-sm">
            <span class="tag">HTML</span>
            <span class="tag">CSS</span>
            <span class="tag">JavaScript</span>
          </div>
        </div>
      </div>

      <!-- PROJECT 4 -->
      <div class="col-12 col-md-6">
        <div class="proj-card">
          <div class="row items-center justify-between">
            <div class="proj-num">004</div>
            <div class="row q-gutter-xs">
              <a href="https://aurex-website-git-main-israelidevs-projects.vercel.app/#/" class="proj-link" target="_blank">Live </a>
              <a href="#" class="proj-link" target="_blank">GitHub </a>
            </div>
          </div>
          <div class="proj-type">E-commerce</div>
          <h3 class="proj-title">Aurex Website</h3>
          <p class="proj-desc">A modern e-commerce website built for Aurex — clean product layout, smooth navigation and a polished UI designed to convert visitors.</p>
          <div class="row q-gutter-xs q-mt-sm">
            <span class="tag">Vue 3</span>
            <span class="tag">CSS</span>
            <span class="tag">Quasar</span>
          </div>
        </div>
      </div>

      <!-- PROJECT 5 -->
      <div class="col-12 col-md-6">
        <div class="proj-card">
          <div class="row items-center justify-between">
            <div class="proj-num">005</div>
            <div class="row q-gutter-xs">
              <a href="#" class="proj-link" target="_blank">Live </a>
              <a href="#" class="proj-link" target="_blank">GitHub </a>
            </div>
          </div>
          <div class="proj-type">Open Source</div>
          <h3 class="proj-title">Coming Soon...</h3>
          <p class="proj-desc">Something new is in the works. Stay tuned — the next project is going to be worth the wait.</p>
          <div class="row q-gutter-xs q-mt-sm">
            <span class="tag">...</span>
            <span class="tag">..</span>
            <span class="tag">...</span>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
</script>
<style scoped>
.projects {
  padding: 100px clamp(24px, 8vw, 120px);
  background: var(--bg-secondary);
  min-height: 100vh;
  transition: background 0.4s;
}
.proj-header { margin-bottom: 64px; }
.section-tag {
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 700;
  font-family: 'Manrope', sans-serif;
  display: block;
  margin-bottom: 14px;
  transition: color 0.4s;
}
.section-title {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(48px, 7vw, 80px);
  font-weight: 800;
  color: var(--text-primary);
  color: #111111;
  letter-spacing: -2px;
  line-height: 1.05;
  transition: color 0.4s;
}
.proj-card {
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
  transition: border-color 0.25s, transform 0.25s, background 0.4s;
  cursor: pointer;
}
.proj-card:hover {
  border-color: rgba(232,212,77,0.35);
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.1);
}
.proj-card.featured {
 background: var(--bg-primary);
  border-color: transparent;
}
.proj-num {
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.1em;
}
.proj-link {
  font-size: 12px;
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
  border: 1px solid rgba(232,212,77,0.3);
  padding: 5px 12px;
  border-radius: 100px;
  transition: background 0.2s;
}
.proj-link:hover { background: rgba(232,212,77,0.1); }
.proj-link::after {
  content: ' \2197\FE0E';
}
.proj-type {
  font-size: 14px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 700;
  font-family: 'Manrope', sans-serif;
}
.proj-title {
  font-family: 'Manrope', sans-serif;
  font-size: 24px;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.2;
  transition: color 0.4s;
}
.proj-desc {
  font-size: 18px;
  color: var(--text-secondary);
  line-height: 1.8;
  font-family: 'Manrope', sans-serif;
  font-weight: 400;
  flex: 1;
}
.tag {
  font-size: 14px;
  font-family: 'Manrope', sans-serif;
  font-weight: 500;
  color: var(--accent);
  background: var(--bg-card);
  border: 1px solid rgba(232,212,77,0.25);
  padding: 5px 12px;
  border-radius: 100px;
}

body.dark-theme .section-title { color: #F0F0F0; }
</style>