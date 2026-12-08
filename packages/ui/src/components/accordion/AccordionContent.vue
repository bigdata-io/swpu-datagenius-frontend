<script setup lang="ts">
import { AccordionContent } from 'reka-ui'
import { cn } from '@swpu/utils'

defineProps<{ class?: string }>()
</script>

<template>
  <AccordionContent
    :class="
      cn(
        'overflow-hidden text-base leading-relaxed',
        'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
        $props.class,
      )
    "
  >
    <div class="pb-6 pr-8">
      <slot />
    </div>
  </AccordionContent>
</template>
