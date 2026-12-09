<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { siteConfig } from '@/config/site'
import PageHero from '@/components/common/PageHero.vue'

const { t } = useI18n()
</script>

<template>
  <div class="page-root">
    <PageHero
      :eyebrow="t('nav.contact')"
      :title="t('pages.contact.title')"
      :lead="t('pages.contact.lead')"
    />

    <section class="relative overflow-hidden bg-white py-14 lg:py-20 surface-grid-light">
      <span
        v-parallax="{ yPercent: -10 }"
        class="pointer-events-none absolute -right-24 top-10 size-72 rounded-full bg-brand-signal/8 blur-3xl"
        aria-hidden="true"
      />

      <div class="page-container relative max-w-3xl">
        <dl v-reveal="{ children: true, stagger: 0.08 }" class="mt-8 divide-y divide-line border-y border-line">
          <div data-reveal-item class="grid gap-1 py-5 sm:grid-cols-3">
            <dt class="text-sm text-ink-muted">{{ t('pages.contact.githubLabel') }}</dt>
            <dd class="text-sm sm:col-span-2">
              <a
                :href="siteConfig.github"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-brand-blue hover:underline"
              >
                {{ siteConfig.github }}
                <ArrowUpRight class="size-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>

          <div v-if="siteConfig.contact.email" data-reveal-item class="grid gap-1 py-5 sm:grid-cols-3">
            <dt class="text-sm text-ink-muted">{{ t('pages.contact.emailLabel') }}</dt>
            <dd class="text-sm sm:col-span-2">
              <a
                :href="`mailto:${siteConfig.contact.email}`"
                class="text-brand-blue hover:underline"
              >
                {{ siteConfig.contact.email }}
              </a>
            </dd>
          </div>

          <div v-if="siteConfig.contact.address" data-reveal-item class="grid gap-1 py-5 sm:grid-cols-3">
            <dt class="text-sm text-ink-muted">{{ t('pages.contact.addressLabel') }}</dt>
            <dd class="text-sm sm:col-span-2">
              <span class="text-ink">{{ siteConfig.contact.address }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  </div>
</template>
