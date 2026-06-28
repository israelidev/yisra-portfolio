<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { inject } from '@vercel/analytics'

onMounted(() => {
  inject()
})
</script>