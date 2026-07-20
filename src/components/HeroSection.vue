<template>
  <section class="hero">
    <!-- PARTICLES -->
    <canvas ref="particleCanvas" class="particle-canvas"></canvas>

    <!-- DESKTOP LAYOUT -->
    <div class="hero-desktop" v-if="!isMobile">
      <!-- SOCIAL SIDEBAR -->
      <div class="social-sidebar">
        <a class="social-icon" href="https://instagram.com/yisradev" target="_blank">
          <i class="fa-brands fa-instagram"></i>
        </a>
        <a class="social-icon" href="https://linkedin.com/in/israelidev" target="_blank">
          <i class="fa-brands fa-linkedin-in"></i>
        </a>
        <a class="social-icon" href="https://github.com/israelidev" target="_blank">
          <i class="fa-brands fa-github"></i>
        </a>
        <a class="social-icon" href="https://x.com/yourhandle" target="_blank">
          <i class="fa-brands fa-x-twitter"></i>
        </a>
      </div>

      <!-- BIG BACKGROUND NAME -->
      <div class="bg-name  hero-stagger">
        <span class="bg-name-first">Israel</span>
        <span class="bg-name-last">D'oliveira</span>
      </div>

      <!-- 3D CHARACTER -->
      <div class="character-wrap hero-stagger reveal reveal-delay-4">
        <img :src="characterImg" alt="Israel 3D character" class="character-img" />
      </div>

      <!-- LEFT TEXT -->
      <div class="hero-left-text hero-stagger reveal">
        <div class="hero-role-tag">Frontend Developer</div>
        <p>
          I build <strong>fast, beautiful</strong> web interfaces that users love. From
          pixel-perfect UI to smooth interactions — that's my craft.
        </p>
      </div>

      <!-- RIGHT TEXT + CV -->
      <div class="hero-right-text hero-stagger reveal reveal-delay-3">
        <p>
          Currently leveling up into <strong>fullstack</strong> — Node.js, APIs & databases.
          Building products end-to-end is the goal.
        </p>
        <a class="cv-btn" href="/cv/Israel_d_CV.pdf" download="Israel_d_CV.pdf"> 
          Download CV ↓ </a>
      </div>

      <!-- SCROLL HINT -->
      <div class="scroll-hint">
        <div class="scroll-line"></div>
        <span>scroll</span>
      </div>
    </div>

    <!-- MOBILE LAYOUT -->
    <div class="hero-mobile column items-center" v-if="isMobile">
      <!-- TOP TEXT -->
      <div class="column items-center text-center q-px-lg" style="padding-top: 70px">
        <div class="hero-role-tag">Frontend Developer</div>
        <p class="mobile-desc q-mt-sm">
          I build <strong>fast, beautiful</strong> web interfaces that users love. From
          pixel-perfect UI to smooth interactions — that's my craft.
        </p>
      </div>

      <!-- CHARACTER -->
      <div class="mobile-character-wrap">
        <img :src="characterImg" alt="Israel 3D character" class="character-img" />
      </div>

      <!-- BOTTOM TEXT + CV -->
      <div class="column items-center text-center q-px-lg q-pb-xl">
        <p class="mobile-desc">
          Currently leveling up into <strong>fullstack</strong> — Node.js, APIs & databases.
          Building products end-to-end is the goal.
        </p>
        <a class="cv-btn q-mt-md" href="/cv/Israel_d_CV.pdf" download="Israel_d_CV.pdf"> 
          Download CV ↓ </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import characterImg from 'src/assets/intropic.png'

const isMobile = ref(window.innerWidth <= 1023)
const handleResize = () => {
  isMobile.value = window.innerWidth <= 1023
}

const particleCanvas = ref(null)
let animationId = null

onMounted(() => {
  window.addEventListener('resize', handleResize)

  const canvas = particleCanvas.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  const particles = []
  const count = 60
  const colors = [
    'rgba(232, 212, 77, 0.6)',
    'rgba(255, 255, 255, 0.4)',
    'rgba(232, 212, 77, 0.3)',
    'rgba(255, 255, 255, 0.2)',
  ]

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random(),
      opacitySpeed: Math.random() * 0.01 + 0.003,
      growing: Math.random() > 0.5,
    })
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    particles.forEach((p) => {
      p.x += p.speedX
      p.y += p.speedY
      if (p.x < 0) p.x = canvas.width
      if (p.x > canvas.width) p.x = 0
      if (p.y < 0) p.y = canvas.height
      if (p.y > canvas.height) p.y = 0
      if (p.growing) {
        p.opacity += p.opacitySpeed
        if (p.opacity >= 1) p.growing = false
      } else {
        p.opacity -= p.opacitySpeed
        if (p.opacity <= 0.1) p.growing = true
      }
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = p.color.replace('0.6', p.opacity.toFixed(2))
      ctx.fill()
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2)
      ctx.fillStyle = p.color.replace('0.6', (p.opacity * 0.15).toFixed(2))
      ctx.fill()
    })
    animationId = requestAnimationFrame(animate)
  }

  animate()

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  })

  // stagger hero elements
  const elements = document.querySelectorAll('.hero-stagger')
  elements.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible')
    }, 300 + (i * 200))
  })
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  background: var(--bg-primary);
  transition: background 0.4s;
  overflow: hidden;
}

.particle-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

/*herostagger animation*/
.hero-stagger {
  opacity: 0;
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.hero-stagger.visible {
  opacity: 1;
}


/* ── DESKTOP ── */
.hero-desktop {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bg-name {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  line-height: 0.88;
  pointer-events: none;
  z-index: 1;
  width: 100%;
}
.bg-name-first {
  display: block;
  font-size: clamp(100px, 16vw, 220px);
  font-weight: 800;
  color: rgba(245, 240, 232, 0.18);
  letter-spacing: -2px;
  font-family: 'Manrope', sans-serif;
  text-transform: uppercase;
  -webkit-text-stroke: 1.5px rgba(245, 240, 232, 0.25);
}
.bg-name-last {
  display: block;
  font-size: clamp(80px, 14vw, 190px);
  font-weight: 800;
  color: rgba(245, 240, 232, 0.18);
  letter-spacing: -2px;
  font-family: 'Manrope', sans-serif;
  text-transform: uppercase;
  -webkit-text-stroke: 1.5px rgba(245, 240, 232, 0.25);
}

.character-wrap {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  width: clamp(280px, 38vw, 460px);
}
.character-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 20px 60px rgba(0, 0, 0, 0.4));
}

.social-sidebar {
  position: absolute;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 14px;
  z-index: 10;
}
.social-icon {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--bg-card);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  text-decoration: none;
  color: var(--text-primary);
  font-size: 18px;
  transition:
    background 0.2s,
    border-color 0.2s,
    color 0.2s;
}
.social-icon:hover {
  background: rgba(232, 212, 77, 0.15);
  border-color: var(--accent);
  color: var(--accent);
}

.hero-left-text {
  position: absolute;
  left: clamp(20px, 5vw, 60px);
  bottom: clamp(80px, 12vh, 140px);
  z-index: 4;
  max-width: 240px;
}
.hero-role-tag {
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 700;
  margin-bottom: 12px;
  font-family: 'Manrope', sans-serif;
}
.hero-left-text p {
  font-size: 17px;
  color: var(--text-secondary);
  line-height: 1.8;
  font-weight: 600;
  font-family: 'Manrope', sans-serif;
}
.hero-left-text strong {
  color: var(--text-primary);
  font-weight: 700;
}

.hero-right-text {
  position: absolute;
  right: clamp(60px, 8vw, 100px);
  bottom: clamp(80px, 12vh, 140px);
  z-index: 4;
  max-width: 220px;
  text-align: right;
}
.hero-right-text p {
  font-size: 17px;
  color: var(--text-secondary);
  line-height: 1.8;
  font-weight: 600;
  margin-bottom: 20px;
  font-family: 'Manrope', sans-serif;
}
.hero-right-text strong {
  color: var(--text-primary);
  font-weight: 700;
}

.cv-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent);
  color: #111;
  border: none;
  padding: 15px 30px;
  border-radius: 100px;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  font-family: 'Manrope', sans-serif;
  text-decoration: none;
  transition:
    transform 0.2s,
    background 0.2s;
}
.cv-btn:hover {
  transform: translateY(-2px);
  background: #fff;
}

.scroll-hint {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-family: 'Manrope', sans-serif;
}
.scroll-line {
  width: 1px;
  height: 40px;
  background: var(--border);
  animation: scrollpulse 2s ease infinite;
}
@keyframes scrollpulse {
  0%,
  100% {
    opacity: 0.2;
    transform: scaleY(1);
  }
  50% {
    opacity: 0.6;
    transform: scaleY(0.6);
  }
}

/* ── MOBILE ── */
.hero-mobile {
  position: relative;
  min-height: 100vh;
  z-index: 2;
  padding-top: 100px;
}

.mobile-desc {
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.8;
  font-family: 'Manrope', sans-serif;
  font-weight: 400;
}
.mobile-desc strong {
  color: var(--text-primary);
  font-weight: 700;
}

.mobile-character-wrap {
  width: clamp(220px, 70vw, 320px);
  margin: 0 auto;
  z-index: 3;
}
.mobile-character-wrap .character-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 20px 60px rgba(0, 0, 0, 0.4));
}
</style>
