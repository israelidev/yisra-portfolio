<template>
  <section class="tech-section">
    <div class="tech-label">Tech Stack</div>
    <p class="tech-sub">Tools I use to bring ideas to life</p>

    <div class="marquee-wrapper">
      <div class="marquee-track">
        <div v-for="(tech, i) in [...techs, ...techs]" :key="i" class="tech-item">
          <div class="tech-icon">
            <img :src="tech.icon" :alt="tech.name" />
          </div>
          <span class="tech-name">{{ tech.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const techs = [
  { name: 'VS Code',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
  { name: 'HTML5',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Vue.js',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'Quasar',     icon: 'https://cdn.quasar.dev/logo-v2/svg/logo.svg' },
  { name: 'Node.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Express',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Docker',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Git',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Figma',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Vercel',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
]
</script>

<style scoped>
.tech-section {
  padding: 90px 0;
  background: var(--bg-primary);
  overflow: hidden;
  text-align: center;
  transition: background 0.4s;
}
.tech-label {
  font-family: 'Manrope', sans-serif;
  font-size: 14px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  font-weight: 700;
  margin-bottom: 12px;
}
.tech-sub {
  font-family: 'Manrope', sans-serif;
  font-size: 20px;
  color: var(--text-secondary);
  font-weight: 300;
  margin-bottom: 56px;
}
.marquee-wrapper {
  overflow: hidden;
  width: 100%;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%);
}
.marquee-track {
  display: flex;
  gap: 24px;
  width: max-content;
  animation: marquee 28s linear infinite;
}
.marquee-track:hover { animation-play-state: paused; }
.tech-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  cursor: default;
}
.tech-icon {
  width: 90px; height: 90px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
}
.tech-item:hover .tech-icon {
  background: rgba(232,212,77,0.1);
  border-color: rgba(232,212,77,0.3);
  transform: translateY(-4px);
}
.tech-icon img {
  width: 100%; height: 100%;
  object-fit: contain;
  filter: brightness(0.9);
}
.tech-name {
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 500;
  letter-spacing: 0.05em;
  transition: color 0.2s;
}
.tech-item:hover .tech-name { color: var(--accent); }
@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
</style>