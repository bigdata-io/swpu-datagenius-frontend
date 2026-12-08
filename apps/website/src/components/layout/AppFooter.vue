<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, Github } from 'lucide-vue-next'
import { NAV_ITEMS } from '@swpu/shared'
import { siteConfig } from '@/config/site'
import BrandLogo from '@/components/common/BrandLogo.vue'
import MotionToggle from './MotionToggle.vue'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative overflow-hidden border-t border-white/10 bg-navy-950 text-white">
    <div class="page-container py-16 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <BrandLogo :size="40" />
          <p class="mt-4 text-sm text-mist">{{ t('brand.nameZh') }}</p>
          <p class="mt-5 text-lg font-medium text-white">{{ t('footer.tagline') }}</p>
          <p class="mt-2 text-sm text-mist">{{ t('footer.taglineZh') }}</p>

          <a
            :href="siteConfig.github"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-6 inline-flex items-center gap-2 rounded-btn border border-white/20 px-4 py-2 text-sm text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/8"
          >
            <Github class="size-4" aria-hidden="true" />
            {{ t('footer.github') }}
            <ArrowUpRight class="size-4" aria-hidden="true" />
          </a>
        </div>

        <div class="lg:col-span-4">
          <h2 class="chapter-label text-mist">{{ t('footer.navTitle') }}</h2>
          <ul class="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
            <li v-for="item in NAV_ITEMS" :key="item.key">
              <RouterLink
                :to="item.path"
                class="inline-block py-1 text-sm text-white/75 transition-colors duration-200 hover:text-white lg:py-0"
              >
                {{ t(item.labelKey) }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-3">
          <h2 class="chapter-label text-mist">{{ t('footer.contactTitle') }}</h2>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-if="siteConfig.contact.email">
              <span class="text-mist">{{ t('pages.contact.emailLabel') }}：</span>
              <a
                :href="`mailto:${siteConfig.contact.email}`"
                class="text-white/80 transition-colors hover:text-white"
              >
                {{ siteConfig.contact.email }}
              </a>
            </li>
            <li v-if="siteConfig.contact.address">
              <span class="text-mist">{{ t('pages.contact.addressLabel') }}：</span>
              <span class="text-white/80">{{ siteConfig.contact.address }}</span>
            </li>
            <li v-if="!siteConfig.contact.email && !siteConfig.contact.address" class="text-mist">
              {{ t('footer.contactTbd') }}
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6"
      >
        <p class="text-xs text-mist">
          © {{ year }} {{ t('footer.copyright') }} · {{ t('footer.rights') }}
        </p>
        <MotionToggle />
      </div>
    </div>

    <!-- 巨型字标：品牌收尾 -->
    <p
      aria-hidden="true"
      class="pointer-events-none select-none whitespace-nowrap text-center text-[9vw] font-semibold leading-none tracking-tight text-white/[0.04]"
    >
      SWPU-DataGenius
    </p>
  </footer>
</template>
