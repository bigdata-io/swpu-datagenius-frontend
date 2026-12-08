<script setup lang="ts">
import { AccordionItem } from 'reka-ui'
import { cn } from '@swpu/utils'

defineProps<{ value: string; class?: string }>()
</script>

<template>
  <AccordionItem :value="value" :class="cn('border-b border-current/15', $props.class)">
    <slot />
  </AccordionItem>
</template>
