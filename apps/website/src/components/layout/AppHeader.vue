<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Menu } from 'lucide-vue-next'
import { NAV_ITEMS } from '@swpu/shared'
import { Button } from '@swpu/ui'
import BrandLogo from '@/components/common/BrandLogo.vue'
import LoginDialog from '@/components/auth/LoginDialog.vue'
import { useScrollState } from '@/composables/useScrollState'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import LocaleSwitch from './LocaleSwitch.vue'

const { t } = useI18n()
const route = useRoute()
const ui = useUiStore()
const auth = useAuthStore()
const loginOpen = ref(false)
const { progress, scrolled } = useScrollState()

function isActive(path: string): boolean {
  return path === '/' ? route.path === '/' : route.path.startsWith(path)
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300"
    :class="
      scrolled
        ? 'border-white/10 bg-navy-900/88 backdrop-blur-md'
        : 'border-transparent bg-transparent'
    "
  >
    <div class="page-container flex h-[var(--header-h)] items-center justify-between gap-6">
      <BrandLogo />

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
        <RouterLink
          v-for="item in NAV_ITEMS"
          :key="item.key"
          :to="item.path"
          class="rounded-pill px-3 py-1.5 text-sm transition-colors duration-200"
          :class="[
            isActive(item.path)
              ? 'bg-white font-medium text-navy-900'
              : item.emphasis
                ? 'border border-white/20 text-white/90 hover:border-white/50 hover:bg-white/8'
                : 'text-white/70 hover:bg-white/8 hover:text-white',
          ]"
          :aria-current="isActive(item.path) ? 'page' : undefined"
        >
          {{ t(item.labelKey) }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <Button
          variant="outlineInverse"
          size="sm"
          class="h-10 px-3 sm:px-4"
          :aria-label="auth.isLoggedIn ? auth.user?.email : t('nav.signIn')"
          @click="loginOpen = true"
        >
          {{ auth.isLoggedIn ? t('auth.signedIn') : t('nav.signIn') }}
        </Button>
        <LocaleSwitch class="hidden sm:inline-flex" />
        <button
          type="button"
          class="inline-flex size-11 items-center justify-center rounded-btn border border-white/20 text-white transition-colors hover:border-white/50 lg:hidden"
          :aria-label="t('nav.openMenu')"
          :aria-expanded="ui.navOpen"
          @click="ui.openNav()"
        >
          <Menu class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <LoginDialog v-model:open="loginOpen" />

    <!-- 滚动进度 -->
    <div class="h-px w-full bg-white/6" aria-hidden="true">
      <div
        class="h-full bg-brand-blue transition-[width] duration-150"
        :style="{ width: `${progress * 100}%` }"
      />
    </div>
  </header>
</template>
