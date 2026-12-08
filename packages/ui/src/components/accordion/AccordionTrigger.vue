<script setup lang="ts">
import { AccordionHeader, AccordionTrigger } from 'reka-ui'
import { ChevronDown } from 'lucide-vue-next'
import { cn } from '@swpu/utils'

defineProps<{ class?: string }>()
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      :class="
        cn(
          'group flex flex-1 items-center justify-between gap-4 py-5 text-left text-lg font-medium',
          'transition-colors duration-200 hover:text-brand-blue focus-visible:outline-none',
          $props.class,
        )
      "
    >
      <slot />
      <ChevronDown
        class="size-5 shrink-0 opacity-60 transition-transform duration-300 ease-brand group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </AccordionTrigger>
  </AccordionHeader>
</template>
