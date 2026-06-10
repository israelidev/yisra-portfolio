<template>
  <div class="nav-wrapper">
    <nav class="navbar" :class="{ dark: isDark }">

      <!-- BRAND -->
      <div class="nav-brand">
        <div class="nav-logo-icon">Y</div>
        <span class="nav-brand-name">yisra<span class="accent">dev</span></span>
      </div>

      <!-- DESKTOP LINKS -->
      <ul class="nav-links desktop-only">

        <li v-for="link in links" :key="link.label">
          <a :class="{ active: active === link.label }" @click="navigate(link)">{{ link.label }}</a>
        </li>
      </ul>

      <div class="nav-divider desktop-only" />

      <!-- DESKTOP TOGGLE -->
      <div class="toggle-wrap desktop-only">
        <button class="toggle-switch" :class="{ dark: isDark }" @click="toggleTheme">
          <div class="toggle-knob"></div>
        </button>
      </div>

      <!-- MOBILE RIGHT -->
      <div class="mobile-right mobile-only">
        <button class="toggle-switch small" :class="{ dark: isDark }" @click="toggleTheme">
          <div class="toggle-knob"></div>
        </button>
        <button class="hamburger" :class="{ open: menuOpen, dark: isDark }" @click="menuOpen = !menuOpen">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

    </nav>

    <!-- MOBILE MENU -->
    <Transition name="mobile-menu">
      <div v-if="menuOpen" class="mobile-menu" :class="{ dark: isDark }">
        <ul class="mobile-links">
          <li v-for="link in links" :key="link.label">
            
              <a  :class="{ active: active === link.label }"
              @click="navigate(link); menuOpen = false"
            >{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const isDark = ref(false)
const active = ref('Home')
const menuOpen = ref(false)

const links = [
  { label: 'Home',     id: 'home' },
  { label: 'About',    id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact',  id: 'contact' },
]

const navigate = (link) => {
  active.value = link.label
  const el = document.getElementById(link.id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  document.body.classList.toggle('dark-theme', isDark.value)
}
</script>

<style scoped>
.nav-wrapper {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  width: calc(100% - 32px);
  max-width: 900px;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 10px 14px 10px 18px;
  border-radius: 100px;
  background: #ffffff;
  box-shadow: 0 8px 40px rgba(0,0,0,0.2);
  white-space: nowrap;
  transition: box-shadow 0.3s, background 0.3s;
}

/* BRAND */
.nav-brand { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.nav-logo-icon {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: #1A5C38;
  display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 800;
  color: #E8D44D;
  font-family: 'Manrope', sans-serif;
  flex-shrink: 0;
}
.nav-brand-name {
  font-size: 17px; font-weight: 800;
  color: #1A5C38;
  transition: color 0.3s;
}
.navbar.dark .nav-brand-name { color: #111111; }
.accent { color: #E8D44D; }

/* DIVIDER */
.nav-divider {
  width: 1px; height: 22px;
  background: rgba(26,92,56,0.12);
  transition: background 0.3s;
  flex-shrink: 0;
}
.navbar.dark .nav-divider { background: rgba(0,0,0,0.12); }

/* DESKTOP LINKS */
.nav-links {
  display: flex;
  gap: 2px;
  list-style: none;
  flex: 1;
  justify-content: center;
}
.nav-links a {
  font-size: 15px; font-weight: 700;
  color: #1A5C38;
  padding: 8px 18px;
  border-radius: 100px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  display: block;
}
.nav-links a:hover { background: rgba(26,92,56,0.07); }
.nav-links a.active {
  background: rgba(26,92,56,0.1);
  font-weight: 900;
}
.navbar.dark .nav-links a { color: #111111; }
.navbar.dark .nav-links a:hover { background: rgba(0,0,0,0.07); }
.navbar.dark .nav-links a.active { background: rgba(0,0,0,0.1); }

/* TOGGLE */
.toggle-wrap { display: flex; align-items: center; flex-shrink: 0; }
.toggle-switch {
  width: 52px; height: 28px;
  border-radius: 100px;
  background: #1A5C38;
  position: relative;
  cursor: pointer;
  border: none; outline: none;
  transition: background 0.35s;
  flex-shrink: 0;
}
.toggle-switch.small {
  width: 40px; height: 22px;
}
.toggle-switch.dark { background: #111111; }
.toggle-knob {
  position: absolute;
  top: 3px; left: 3px;
  width: 22px; height: 22px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.25);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.toggle-switch.small .toggle-knob {
  width: 16px; height: 16px;
  top: 3px; left: 3px;
}
.toggle-switch.dark .toggle-knob { transform: translateX(24px); }
.toggle-switch.small.dark .toggle-knob { transform: translateX(18px); }

/* HAMBURGER */
.hamburger {
  width: 36px; height: 36px;
  border: none;
  background: rgba(26,92,56,0.1);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 0;
  flex-shrink: 0;
  transition: background 0.3s;
}
.hamburger:hover { background: rgba(26,92,56,0.2); }
.hamburger span {
  display: block;
  width: 18px; height: 2px;
  background: #1A5C38;
  border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s, background 0.3s;
  transform-origin: center;
}
.hamburger.dark { background: rgba(255,255,255,0.12); }
.hamburger.dark:hover { background: rgba(255,255,255,0.22); }
.hamburger.dark span { background: #000000; }
.hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; }
.hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* MOBILE RIGHT */
.mobile-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

/* MOBILE MENU */
.mobile-menu {
  background: #ffffff;
  border-radius: 20px;
  margin-top: 10px;
  padding: 12px;
  box-shadow: 0 8px 40px rgba(0,0,0,0.15);
  transition: background 0.3s;
}
.mobile-menu.dark { background: #1A1A1A; }
.mobile-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mobile-links a {
  display: block;
  font-size: 18px;
  font-weight: 600;
  color: #1A5C38;
  padding: 16px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  font-family: 'Manrope', sans-serif;
}
.mobile-links a:hover { background: rgba(26,92,56,0.07); }
.mobile-links a.active {
  background: rgba(26,92,56,0.1);
  font-weight: 700;
}
.mobile-menu.dark .mobile-links a { color: #F0F0F0; }
.mobile-menu.dark .mobile-links a:hover { background: rgba(255,255,255,0.06); }
.mobile-menu.dark .mobile-links a.active { background: rgba(255,255,255,0.08); }

/* TRANSITIONS */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* RESPONSIVE */
.desktop-only { display: flex; }
.mobile-only { display: none; }

@media (max-width: 768px) {
  .nav-wrapper {
    top: 12px;
    width: calc(100% - 24px);
  }
  .desktop-only { display: none !important; }
  .mobile-only { display: flex !important; align-items: center; gap: 10px; }
  .navbar {
    gap: 0;
    justify-content: space-between;
    padding: 8px 14px;
    border-radius: 100px;
  }
}
</style>