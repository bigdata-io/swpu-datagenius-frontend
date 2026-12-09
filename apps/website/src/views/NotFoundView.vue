<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ArrowRight } from 'lucide-vue-next'
import { Button } from '@swpu/ui'

const { t } = useI18n()
</script>

<template>
  <div class="page-root">
    <section class="bg-navy-900 py-32 text-white surface-grid lg:py-44">
      <div class="page-container">
        <p class="chapter-label text-mist">404</p>
        <h1 class="mt-4 text-3xl font-semibold sm:text-5xl">{{ t('pages.notFound.title') }}</h1>
        <p class="mt-4 max-w-xl text-base leading-relaxed text-mist">
          {{ t('pages.notFound.lead') }}
        </p>
        <Button class="mt-8" to="/" size="lg" variant="inverse">
          {{ t('pages.notFound.cta') }}
          <ArrowRight class="size-4" aria-hidden="true" />
        </Button>
      </div>
    </section>
  </div>
</template>
