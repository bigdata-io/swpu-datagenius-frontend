<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { siteConfig } from '@/config/site'
import PageHero from '@/components/common/PageHero.vue'
import ContentNotice from '@/components/common/ContentNotice.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero
    :eyebrow="t('nav.contact')"
    :title="t('pages.contact.title')"
    :lead="t('pages.contact.lead')"
  />

  <section class="bg-white py-14 lg:py-20">
    <div class="page-container max-w-3xl">
      <ContentNotice :message="t('pages.contact.note')" />

      <dl class="mt-8 divide-y divide-line border-y border-line">
        <div class="grid gap-1 py-5 sm:grid-cols-3">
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

        <div class="grid gap-1 py-5 sm:grid-cols-3">
          <dt class="text-sm text-ink-muted">{{ t('pages.contact.emailLabel') }}</dt>
          <dd class="text-sm sm:col-span-2">
            <a
              v-if="siteConfig.contact.email"
              :href="`mailto:${siteConfig.contact.email}`"
              class="text-brand-blue hover:underline"
            >
              {{ siteConfig.contact.email }}
            </a>
            <span v-else class="text-ink-muted">{{ t('common.tbd') }}</span>
          </dd>
        </div>

        <div class="grid gap-1 py-5 sm:grid-cols-3">
          <dt class="text-sm text-ink-muted">{{ t('pages.contact.addressLabel') }}</dt>
          <dd class="text-sm sm:col-span-2">
            <span v-if="siteConfig.contact.address" class="text-ink">
              {{ siteConfig.contact.address }}
            </span>
            <span v-else class="text-ink-muted">{{ t('common.tbd') }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
