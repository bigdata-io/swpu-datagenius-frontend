<script setup lang="ts">
import logoFull from '@/assets/brand/logo-full.png'

withDefaults(defineProps<{ size?: number }>(), {
  size: 36,
})
</script>

<template>
  <RouterLink
    to="/"
    class="group inline-flex items-center focus-visible:outline-none"
    aria-label="SWPU-DataGenius"
  >
    <img
      :src="logoFull"
      alt="SWPU-DataGenius"
      :style="{ height: `${size}px` }"
      class="w-auto select-none"
      decoding="async"
    />
  </RouterLink>
</template>
