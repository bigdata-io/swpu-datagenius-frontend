<script setup lang="ts">
import { AccordionRoot } from 'reka-ui'

/**
 * shadcn-vue 风格的 Accordion 封装（基于 reka-ui）。
 * 只做样式与默认行为的收敛，不改变原语语义。
 */
withDefaults(
  defineProps<{
    type?: 'single' | 'multiple'
    collapsible?: boolean
    defaultValue?: string | string[]
    modelValue?: string | string[]
    class?: string
  }>(),
  {
    type: 'single',
    collapsible: true,
  },
)
</script>

<template>
  <AccordionRoot
    :type="type"
    :collapsible="collapsible"
    :default-value="defaultValue"
    :model-value="modelValue"
    :class="$props.class"
  >
    <slot />
  </AccordionRoot>
</template>
