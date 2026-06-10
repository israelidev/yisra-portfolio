<template>
  <section class="about">

    <div class="about-header">
      <span class="section-tag">01 — About me</span>
      <h2 class="section-title">Who is Israel?</h2>
    </div>

    <div class="row q-col-gutter-xl ">

      <!-- LEFT — TEXT -->
      <div class="col-12 col-md-6 ">
        <p class="about-p">
          Hey — I'm <strong>Israel d'oliveira</strong>, a frontend developer based in Benin. I'm passionate about building web experiences that feel fast, look beautiful and work perfectly.
        </p>
        <p class="about-p">
          I started my journey with <strong>HTML & CSS</strong>, fell in love with Vue.js and Quasar, and now I'm on a mission to become a <strong>fullstack developer</strong> — because I want to own the whole product, from pixel to server.
        </p>
        <p class="about-p">
          When I'm not coding, I'm on Instagram as <strong>@yisradev</strong>, sharing my journey, learning in public and connecting with other developers.
        </p>

        <div class="future-plans">
          <div class="plans-label">Future plans</div>
          <div class="plans-list">
            <div class="plan-item">
              <span class="plan-dot"></span>
              Master Node.js & Express
            </div>
            <div class="plan-item">
              <span class="plan-dot"></span>
              Build fullstack SaaS products
            </div>
            <div class="plan-item">
              <span class="plan-dot"></span>
              Contribute to open source
            </div>
            <div class="plan-item">
              <span class="plan-dot"></span>
              Launch my own startup
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT — CARDS -->
      <div class="col-12 col-md-6">
        <div class="column q-gutter-md">

          <div class="info-card">
            <div class="card-label">Current stack</div>
            <div class="chips">
              <span class="chip">Vue 3</span>
              <span class="chip">Quasar</span>
              <span class="chip">JavaScript</span>
              <span class="chip">TypeScript</span>
              <span class="chip">HTML / CSS</span>
              <span class="chip">Figma</span>
              <span class="chip">Git</span>
            </div>
            <div class="card-label q-mt-md">Learning now</div>
            <div class="chips">
              <span class="chip learning">Node.js</span>
              <span class="chip learning">Express</span>
              <span class="chip learning">PostgreSQL</span>
              <span class="chip learning">REST APIs</span>
            </div>
          </div>

          <div class="stats-card">
            <div class="row justify-around items-center full-width">
              <div class="stat text-center">
                <div class="stat-num">12<span>+</span></div>
                <div class="stat-label">Projects built</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat text-center">
                <div class="stat-num">3<span>yr</span></div>
                <div class="stat-label">Experience</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat text-center">
                <div class="stat-num">∞</div>
                <div class="stat-label">Curiosity</div>
              </div>
            </div>
          </div>

          <div class="solution-card">
            <div class="solution-icon">💡</div>
            <div class="solution-title">What I solve</div>
            <p class="solution-text">
              Slow, ugly, hard-to-use interfaces. I turn complex problems into simple, elegant web experiences that users actually enjoy.
            </p>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>
<script setup>  
</script>

<style scoped>
.about {
  padding: 100px clamp(24px, 8vw, 120px);
  background: var(--bg-secondary);
  min-height: 100vh;
  transition: background 0.4s;
}
.about-header { margin-bottom: 48px; }
.section-tag {
  font-size: 16px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #1A5C38;
  font-weight: 900;
  font-family: 'Manrope', sans-serif;
  display: block;
  margin-bottom: 14px;
  transition: color 0.4s;
}
.section-title {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(48px, 7vw, 80px);
  font-weight: 800;
  color: #111111;
  letter-spacing: -2px;
  line-height: 1.05;
  transition: color 0.4s;
}
.about-p {
  font-size: 20px;
  line-height: 2;
  color: #777;
  margin-bottom: 24px;
  font-family: 'Manrope', sans-serif;
  font-weight: 500;
}
.about-p strong { color: #111111; font-weight: 700; }
.future-plans {
  margin-top: 36px;
  padding: 28px;
  background: #1A5C38;
  border-radius: 16px;
  transition: background 0.4s;
}
.plans-label {
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #E8D44D;
  font-weight: 700;
  font-family: 'Manrope', sans-serif;
  margin-bottom: 18px;
}
.plans-list { display: flex; flex-direction: column; gap: 14px; }
.plan-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 17px;
  color: rgba(245,240,232,0.85);
  font-family: 'Manrope', sans-serif;
  font-weight: 400;
}
.plan-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: #E8D44D;
  flex-shrink: 0;
}
.info-card {
  background: #ffffff;
  border: 1px solid rgba(0,0,0,0.06);
  border-radius: 16px;
  padding: 28px;
  transition: background 0.4s, border-color 0.4s;
}
.card-label {
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #1A5C38;
  font-weight: 700;
  font-family: 'Manrope', sans-serif;
  margin-bottom: 14px;
  transition: color 0.4s;
}
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  font-size: 13px;
  font-family: 'Manrope', sans-serif;
  font-weight: 500;
  color: #1A5C38;
  background: rgba(26,92,56,0.08);
  border: 1px solid rgba(26,92,56,0.2);
  padding: 7px 16px;
  border-radius: 100px;
  transition: color 0.4s, background 0.4s, border-color 0.4s;
}
.chip.learning {
  color: #E8A020;
  background: rgba(232,160,32,0.08);
  border-color: rgba(232,160,32,0.25);
}
.stats-card {
  background: #1A5C38;
  border-radius: 16px;
  padding: 28px;
  transition: background 0.4s;
}
.stat-num {
  font-family: 'Manrope', sans-serif;
  font-size: 40px;
  font-weight: 800;
  color: #F5F0E8;
  line-height: 1;
}
.stat-num span { font-size: 18px; color: #E8D44D; }
.stat-label {
  font-size: 13px;
  color: rgba(245,240,232,0.5);
  font-family: 'Manrope', sans-serif;
  margin-top: 6px;
  letter-spacing: 0.05em;
}
.stat-divider {
  width: 1px; height: 48px;
  background: rgba(255,255,255,0.1);
}
.solution-card {
  background: #ffffff;
  border: 1px solid rgba(0,0,0,0.06);
  border-radius: 16px;
  padding: 28px;
  transition: background 0.4s, border-color 0.4s;
}
.solution-icon { font-size: 32px; margin-bottom: 12px; }
.solution-title {
  font-family: 'Manrope', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #111111;
  margin-bottom: 10px;
  transition: color 0.4s;
}
.solution-text {
  font-size: 18px;
  color: #777;
  line-height: 1.8;
  font-family: 'Manrope', sans-serif;
  font-weight: 400;
}

/* DARK MODE */
body.dark-theme .about { background: #171717; }
body.dark-theme .section-tag { color: #E8D44D; }
body.dark-theme .section-title { color: #F0F0F0; }
body.dark-theme .about-p { color: #888; }
body.dark-theme .about-p strong { color: #F0F0F0; }
body.dark-theme .future-plans { background: #0D0D0D; }
body.dark-theme .info-card { background: #1A1A1A; border-color: rgba(255,255,255,0.07); }
body.dark-theme .card-label { color: #F0F0F0; }
body.dark-theme .chip { color: #F0F0F0; background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.1); }
body.dark-theme .chip.learning { color: #E8A020; background: rgba(232,160,32,0.08); border-color: rgba(232,160,32,0.25); }
body.dark-theme .stats-card { background: #0D0D0D; }
body.dark-theme .stat-num { color: #F0F0F0; }
body.dark-theme .stat-num span { color: #ffffff; }
body.dark-theme .stat-label { color: rgba(240,240,240,0.4); }
body.dark-theme .solution-card { background: #1A1A1A; border-color: rgba(255,255,255,0.07); }
body.dark-theme .solution-title { color: #F0F0F0; }
</style>