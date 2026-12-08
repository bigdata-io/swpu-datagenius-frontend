<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { ArrowUpRight, X } from 'lucide-vue-next'
import { NAV_ITEMS } from '@swpu/shared'
import { siteConfig } from '@/config/site'
import { useUiStore } from '@/stores/ui'
import BrandLogo from '@/components/common/BrandLogo.vue'
import LocaleSwitch from './LocaleSwitch.vue'

const { t } = useI18n()
const route = useRoute()
const ui = useUiStore()

function isActive(path: string): boolean {
  return path === '/' ? route.path === '/' : route.path.startsWith(path)
}

watch(
  () => route.fullPath,
  () => ui.closeNav(),
)

watch(
  () => ui.navOpen,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  },
)

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') ui.closeNav()
}

onMounted(() => window.addEventListener('keydown', onKeydown))

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="ui.navOpen"
        class="fixed inset-0 z-[60] flex flex-col bg-navy-950 text-white surface-grid"
        role="dialog"
        aria-modal="true"
        :aria-label="t('nav.openMenu')"
      >
        <div class="page-container flex h-[var(--header-h)] shrink-0 items-center justify-between">
          <BrandLogo />
          <button
            type="button"
            class="inline-flex size-10 items-center justify-center rounded-btn border border-white/20 text-white transition-colors hover:border-white/50"
            :aria-label="t('nav.closeMenu')"
            @click="ui.closeNav()"
          >
            <X class="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav class="page-container flex-1 overflow-y-auto py-6" aria-label="Mobile">
          <ul class="divide-y divide-white/10 border-y border-white/10">
            <li v-for="(item, index) in NAV_ITEMS" :key="item.key">
              <RouterLink
                :to="item.path"
                class="drawer-item flex items-baseline gap-4 py-4 transition-colors"
                :class="isActive(item.path) ? 'text-white' : 'text-white/70 hover:text-white'"
                :style="{ animationDelay: `${index * 40}ms` }"
              >
                <span class="text-xs text-mist tabular-nums">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span class="text-2xl font-semibold">{{ t(item.labelKey) }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div
          class="page-container flex shrink-0 items-center justify-between gap-4 border-t border-white/10 py-5"
        >
          <LocaleSwitch />
          <a
            :href="siteConfig.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-white"
          >
            GitHub
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.24s var(--ease-brand);
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-item {
  animation: drawer-in 0.5s var(--ease-brand) both;
}

@keyframes drawer-in {
  from {
    opacity: 0;
    transform: translate3d(0, 16px, 0);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

html[data-motion='off'] .drawer-enter-active,
html[data-motion='off'] .drawer-leave-active {
  transition: none;
}

html[data-motion='off'] .drawer-item {
  animation: none;
}
</style>
