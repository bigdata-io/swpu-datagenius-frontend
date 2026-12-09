<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'

/** 6 位验证码分格输入：支持自动聚焦、退格回退与整串粘贴 */
const props = withDefaults(
  defineProps<{ length?: number; disabled?: boolean; groupLabel?: string }>(),
  {
    length: 6,
    disabled: false,
    groupLabel: 'Verification code',
  },
)

const model = defineModel<string>({ default: '' })
const slots = ref<Array<HTMLInputElement | null>>([])

function digits(): string[] {
  return Array.from({ length: props.length }, (_, index) => model.value[index] ?? '')
}

function write(next: string[]): void {
  model.value = next.join('').slice(0, props.length)
}

function focus(index: number): void {
  slots.value[Math.max(0, Math.min(index, props.length - 1))]?.focus()
}

function onInput(index: number, event: Event): void {
  const target = event.target as HTMLInputElement
  const incoming = target.value.replace(/\D/g, '')
  const next = digits()

  if (incoming.length > 1) {
    incoming.slice(0, props.length - index).split('').forEach((digit, offset) => {
      next[index + offset] = digit
    })
    write(next)
    focus(index + incoming.length)
    return
  }

  next[index] = incoming
  write(next)
  target.value = incoming
  if (incoming) focus(index + 1)
}

function onKeydown(index: number, event: KeyboardEvent): void {
  if (event.key === 'Backspace' && !digits()[index] && index > 0) {
    const next = digits()
    next[index - 1] = ''
    write(next)
    focus(index - 1)
    event.preventDefault()
  } else if (event.key === 'ArrowLeft' && index > 0) {
    focus(index - 1)
    event.preventDefault()
  } else if (event.key === 'ArrowRight' && index < props.length - 1) {
    focus(index + 1)
    event.preventDefault()
  }
}

function onPaste(event: ClipboardEvent): void {
  event.preventDefault()
  const pasted = event.clipboardData?.getData('text')?.replace(/\D/g, '') ?? ''
  if (!pasted) return
  const next = digits()
  pasted.slice(0, props.length).split('').forEach((digit, index) => {
    next[index] = digit
  })
  write(next)
  focus(pasted.length)
}

watch(
  () => model.value,
  (value) => {
    if (value.length > props.length) model.value = value.slice(0, props.length)
  },
)

onBeforeUnmount(() => {
  slots.value = []
})
</script>

<template>
  <div class="flex gap-2 sm:gap-3" role="group" :aria-label="groupLabel" @paste="onPaste">
    <input
      v-for="index in length"
      :key="index"
      :ref="(el) => { slots[index - 1] = el as HTMLInputElement | null }"
      :value="digits()[index - 1]"
      type="text"
      inputmode="numeric"
      autocomplete="one-time-code"
      pattern="[0-9]*"
      maxlength="1"
      :disabled="disabled"
      :aria-label="`Digit ${index}`"
      class="h-12 min-w-0 flex-1 rounded-btn border border-line bg-white text-center text-xl font-semibold text-ink tabular-nums outline-none transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 disabled:opacity-60 sm:h-14"
      @input="onInput(index - 1, $event)"
      @keydown="onKeydown(index - 1, $event)"
    />
  </div>
</template>
