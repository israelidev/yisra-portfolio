<template>
  <section class="education">

    <div class="edu-header">
      <span class="section-tag">02 — Background</span>
      <h2 class="section-title">Education &<br>Experience</h2>
    </div>

    <div class="row q-col-gutter-md">

      <!-- UNIVERSITY -->
      <div class="col-12 col-md-6">
        <div class="edu-card featured">
          <div class="row items-center justify-between">
            <div class="logo-wrap">
              <img :src="muglogo" alt="Methodist University Ghana" class="inst-logo" />
            </div>
            <div class="badge">2021 — 2025</div>
          </div>
          <div class="card-body">
            <div class="card-type">University Education</div>
            <h3 class="card-title">Methodist University Ghana</h3>
            <p class="card-desc">Enrolled in a 4-year program that built my foundation in technology, problem solving and digital thinking. Where my passion for development truly started.</p>
            <div class="row q-gutter-xs q-mt-sm">
              <span class="tag">Computer Science</span>
              <span class="tag">Technology</span>
              <span class="tag">Ghana</span>
            </div>
          </div>
        </div>
      </div>

      <!-- INTERNSHIP -->
      <div class="col-12 col-md-6">
        <div class="edu-card">
          <div class="row items-center justify-between">
            <div class="logo-wrap dark">
              <img :src="sfplogo" alt="SFP" class="inst-logo" />
            </div>
            <div class="badge active">Current</div>
          </div>
          <div class="card-body">
            <div class="card-type">Internship</div>
            <h3 class="card-title">SFP — Frontend and Devops Intern</h3>
            <p class="card-desc">Gaining real-world experience building interfaces, working in a team environment and shipping actual products used by real users.</p>
            <div class="row q-gutter-xs q-mt-sm">
              <span class="tag">Vue.js</span>
              <span class="tag">Quasar</span>
              <span class="tag">Real Projects</span>
            </div>
          </div>
        </div>
      </div>

      <!-- GRAPHIC DESIGN -->
      <div class="col-12 col-md-6">
        <div class="edu-card">
          <div class="row items-center justify-between">
            <div class="logo-wrap icon">
              <q-icon name="design_services" size="md" />
            </div>
            <div class="badge">Self-taught</div>
          </div>
          <div class="card-body">
            <div class="card-type">Graphic Design</div>
            <h3 class="card-title">Self-Taught Designer</h3>
            <p class="card-desc">Learned graphic design through dedication and online resources — YouTube tutorials, design communities and hands-on practice. No classroom needed.</p>
            <div class="row q-gutter-xs q-mt-sm">
              <span class="tag">Figma</span>
              <span class="tag">Canva</span>
              <span class="tag">YouTube</span>
              <span class="tag">Logo Design</span>
            </div>
          </div>
        </div>
      </div>

      <!-- FREELANCE -->
      <div class="col-12 col-md-6">
        <div class="edu-card">
          <div class="row items-center justify-between">
            <div class="logo-wrap icon">
              <q-icon name="model_training" size="md" />
            </div>
            <div class="badge">Ongoing</div>
          </div>
          <div class="card-body">
            <div class="card-type">Freelance</div>
            <h3 class="card-title">Independent Developer</h3>
            <p class="card-desc">Taking on freelance projects — building websites, designing interfaces and delivering solutions for clients who need quality digital work.</p>
            <div class="row q-gutter-xs q-mt-sm">
              <span class="tag">Web Dev</span>
              <span class="tag">UI Design</span>
              <span class="tag">Clients</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import muglogo from 'src/assets/muglogo.png'
import sfplogo from 'src/assets/sfplogo.png'
</script>
<style scoped>
.education {
  padding: 100px clamp(24px, 8vw, 120px);
  background: var(--bg-primary);
  min-height: 100vh;
  transition: background 0.4s;
}
.edu-header { margin-bottom: 64px; }
.section-tag {
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 700;
  font-family: 'Manrope', sans-serif;
  display: block;
  margin-bottom: 14px;
}
.section-title {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(48px, 7vw, 80px);
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -2px;
  line-height: 1.05;
}
.edu-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 28px;
  transition: border-color 0.25s, transform 0.25s, background 0.4s;
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 100%;
}
.edu-card:hover {
  border-color: rgba(232,212,77,0.35);
  transform: translateY(-4px);
}
.edu-card.featured {
  border-color: rgba(245,240,232,0.15);
  background: rgba(255,255,255,0.07);
}
.edu-card.featured:hover { border-color: rgba(232,212,77,0.4); }
.logo-wrap {
  width: 80px; height: 56px;
  background: #fff;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  overflow: hidden;
}
.logo-wrap.dark {
  background: #0a0a0a;
  border: 1px solid rgba(255,255,255,0.1);
}
.logo-wrap.icon {
  background: rgba(232,212,77,0.1);
  border: 1px solid rgba(232,212,77,0.2);
  color: var(--accent);
}
.inst-logo { width: 100%; height: 100%; object-fit: contain; }
.badge {
  font-size: 12px;
  font-family: 'Manrope', sans-serif;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 6px 14px;
  border-radius: 100px;
}
.badge.active {
  color: #4CAF82;
  background: rgba(76,175,130,0.1);
  border-color: rgba(76,175,130,0.3);
}
.card-body { display: flex; flex-direction: column; gap: 10px; }
.card-type {
  font-size: 14px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 700;
  font-family: 'Manrope', sans-serif;
}
.card-title {
  font-family: 'Manrope', sans-serif;
  font-size: 24px;
  font-weight: 800;
  color: var(--text-primary);
  line-height: 1.2;
}
.card-desc {
  font-size: 18px;
  color: var(--text-secondary);
  line-height: 1.8;
  font-family: 'Manrope', sans-serif;
  font-weight: 400;
}
.tag {
  font-size: 14px;
  font-family: 'Manrope', sans-serif;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 5px 12px;
  border-radius: 100px;
}
</style>