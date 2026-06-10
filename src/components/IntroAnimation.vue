<template>
  <Transition name="intro">
    <div v-if="visible" class="intro-screen">
      <div class="type-wrap">
        <span class="typed-text">{{ displayText }}</span>
        <span class="cursor" :class="{ done: typingDone }"></span>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['done'])

const lines = ["israel  d'oliveira.", 'Frontend Developer.']
const displayText = ref('')
const typingDone = ref(false)
const visible = ref(true)

onMounted(() => {
  let lineIndex = 0
  let charIndex = 0

  const type = () => {
    const currentLine = lines[lineIndex]
    if (charIndex <= currentLine.length) {
      displayText.value = currentLine.slice(0, charIndex)
      charIndex++
      setTimeout(type, 80)
    } else {
      if (lineIndex < lines.length - 1) {
        setTimeout(() => deleteLine(), 900)
      } else {
        typingDone.value = true
        setTimeout(() => {
          visible.value = false
          emit('done')
        }, 1000)
      }
    }
  }

  const deleteLine = () => {
    const currentLine = lines[lineIndex]
    if (charIndex > 0) {
      charIndex--
      displayText.value = currentLine.slice(0, charIndex)
      setTimeout(deleteLine, 40)
    } else {
      lineIndex++
      charIndex = 0
      setTimeout(type, 300)
    }
  }

  setTimeout(type, 600)
})
</script>

<style scoped>
.intro-screen {
  position: fixed;
  inset: 0;
  background: #1A5C38;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.type-wrap {
  display: flex;
  align-items: center;
}
.typed-text {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(32px, 6vw, 72px);
  font-weight: 800;
  color: #F5F0E8;
  letter-spacing: -1.5px;
}
.cursor {
  display: inline-block;
  width: 4px;
  height: clamp(36px, 6vw, 76px);
  background: #E8D44D;
  margin-left: 6px;
  border-radius: 2px;
  animation: blink 0.7s steps(1) infinite;
  vertical-align: middle;
  transition: opacity 0.3s;
}
.cursor.done { animation: none; opacity: 0; }

@keyframes blink {
  0%, 100% { opacity: 1 }
  50%       { opacity: 0 }
}

.intro-leave-active {
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.intro-leave-to {
  opacity: 0;
  transform: scale(1.03);
}
</style>