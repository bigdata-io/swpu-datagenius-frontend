<script setup lang="ts">
import logoFull from '@/assets/brand/logo-full.png'
import { siteConfig } from '@/config/site'

withDefaults(defineProps<{ size?: number }>(), {
  size: 36,
})
</script>

<template>
  <RouterLink
    to="/"
    class="group inline-flex items-center focus-visible:outline-none"
    :aria-label="siteConfig.name"
  >
    <img
      :src="logoFull"
      :alt="siteConfig.name"
      :style="{ height: `${size}px` }"
      class="w-auto select-none"
      decoding="async"
    />
  </RouterLink>
</template>
