import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { AuthErrorCode, AuthSession } from '@swpu/types'
import { AuthApiError, sendEmailCode, verifyEmailCode } from '@/api/auth'
import { siteConfig } from '@/config/site'

/** 认证流程状态：前端壳，token 只存在内存，刷新页面即退出 */
export const useAuthStore = defineStore('auth', () => {
  const session = ref<AuthSession | null>(null)
  const status = ref<'idle' | 'sending' | 'verifying'>('idle')
  const error = ref<AuthErrorCode | null>(null)

  const isLoggedIn = computed(() => session.value !== null)
  const user = computed(() => session.value?.user ?? null)
  const isAvailable = computed(() => !!siteConfig.apiBaseUrl)

  function toErrorCode(cause: unknown, fallback: AuthErrorCode): AuthErrorCode {
    return cause instanceof AuthApiError ? cause.code : fallback
  }

  function clearError(): void {
    error.value = null
  }

  async function requestCode(email: string): Promise<boolean> {
    if (status.value !== 'idle') return false

    if (!email.trim()) {
      error.value = 'emailRequired'
      return false
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      error.value = 'emailInvalid'
      return false
    }

    error.value = null
    status.value = 'sending'
    try {
      await sendEmailCode(email.trim())
      return true
    } catch (cause) {
      error.value = toErrorCode(cause, 'sendFailed')
      return false
    } finally {
      status.value = 'idle'
    }
  }

  async function signIn(email: string, code: string): Promise<boolean> {
    if (status.value !== 'idle') return false

    const digits = code.replace(/\D/g, '')
    if (!digits) {
      error.value = 'codeRequired'
      return false
    }
    if (digits.length !== 6) {
      error.value = 'codeInvalid'
      return false
    }

    error.value = null
    status.value = 'verifying'
    try {
      session.value = await verifyEmailCode(email.trim(), digits)
      return true
    } catch (cause) {
      error.value = toErrorCode(cause, 'verifyFailed')
      return false
    } finally {
      status.value = 'idle'
    }
  }

  function signOut(): void {
    session.value = null
    error.value = null
  }

  return {
    session,
    status,
    error,
    user,
    isLoggedIn,
    isAvailable,
    clearError,
    requestCode,
    signIn,
    signOut,
  }
})
