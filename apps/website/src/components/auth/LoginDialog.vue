<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
} from '@swpu/ui'
import { Button } from '@swpu/ui'
import CodeInput from './CodeInput.vue'
import { useAuthStore } from '@/stores/auth'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const { t } = useI18n()
const auth = useAuthStore()

const email = ref('')
const code = ref('')
const countdown = ref(0)
let timer: number | undefined

const errorKey = computed(() => (auth.error ? `auth.errors.${auth.error}` : ''))
const sending = computed(() => auth.status === 'sending')
const verifying = computed(() => auth.status === 'verifying')

function setOpen(value: boolean): void {
  emit('update:open', value)
}

function stopTimer(): void {
  if (timer !== undefined) {
    window.clearInterval(timer)
    timer = undefined
  }
}

function startTimer(): void {
  stopTimer()
  countdown.value = 60
  timer = window.setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) stopTimer()
  }, 1000)
}

async function onSendCode(): Promise<void> {
  const sent = await auth.requestCode(email.value)
  if (sent) startTimer()
}

async function onSubmit(): Promise<void> {
  const success = await auth.signIn(email.value, code.value)
  if (!success) return

  setOpen(false)
  email.value = ''
  code.value = ''
  countdown.value = 0
  stopTimer()
}

function onOpenChange(value: boolean): void {
  setOpen(value)
  if (!value) {
    auth.clearError()
    stopTimer()
  }
}

watch(
  () => props.open,
  (open) => {
    if (!open) {
      auth.clearError()
      stopTimer()
    }
  },
)

onBeforeUnmount(stopTimer)
</script>

<template>
  <DialogRoot :open="open" @update:open="onOpenChange">
    <DialogPortal>
      <DialogOverlay
        class="fixed inset-0 z-[70] bg-navy-950/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0"
      />
      <DialogContent
        class="fixed left-1/2 top-1/2 z-[71] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-card border border-line bg-white p-6 shadow-2xl outline-none sm:p-8"
      >
        <div class="flex items-start justify-between gap-6">
          <div>
            <DialogTitle class="text-xl font-semibold text-ink lg:text-2xl">
              {{ t('auth.title') }}
            </DialogTitle>
            <DialogDescription class="mt-2 text-sm leading-relaxed text-ink-muted">
              {{ t('auth.subtitle') }}
            </DialogDescription>
          </div>
          <DialogClose
            class="-mr-1 -mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-btn text-xl text-ink-muted transition-colors hover:bg-surface hover:text-ink"
            :aria-label="t('common.close')"
          >
            ×
          </DialogClose>
        </div>

        <form class="mt-7 space-y-5" @submit.prevent="onSubmit">
          <div>
            <label for="auth-email" class="block text-sm font-medium text-ink">
              {{ t('auth.emailLabel') }}
            </label>
            <input
              id="auth-email"
              v-model="email"
              type="email"
              :placeholder="t('auth.emailPlaceholder')"
              autocomplete="email"
              class="mt-2 h-12 w-full rounded-btn border border-line bg-white px-4 text-base text-ink outline-none transition-colors placeholder:text-ink-muted/70 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              @input="auth.clearError()"
            />
          </div>

          <div>
            <span class="block text-sm font-medium text-ink">
              {{ t('auth.codeLabel') }}
            </span>
            <CodeInput
              v-model="code"
              class="mt-2"
              :group-label="t('auth.codeLabel')"
              :disabled="verifying"
              @update:model-value="auth.clearError()"
            />
          </div>

          <div class="flex items-center justify-between gap-4">
            <button
              type="button"
              class="text-sm font-medium text-brand-blue transition-opacity hover:opacity-75 disabled:cursor-not-allowed disabled:opacity-50"
              :disabled="sending || countdown > 0"
              @click="onSendCode"
            >
              {{
                countdown > 0
                  ? t('auth.resendIn', { n: countdown })
                  : auth.error === 'sendFailed' || auth.error === 'serviceUnavailable'
                    ? t('auth.resend')
                    : t('auth.sendCode')
              }}
            </button>
            <span v-if="auth.isLoggedIn" class="text-xs text-ink-muted">
              {{ t('auth.signedIn') }}
            </span>
          </div>

          <p v-if="errorKey" role="alert" class="text-sm text-red-600">
            {{ t(errorKey) }}
          </p>

          <div class="flex items-center justify-end gap-3 border-t border-line pt-5">
            <Button type="button" variant="outline" @click="setOpen(false)">
              {{ t('auth.cancel') }}
            </Button>
            <Button type="submit" variant="primary" :disabled="verifying">
              {{ t('auth.submit') }}
            </Button>
          </div>
        </form>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
