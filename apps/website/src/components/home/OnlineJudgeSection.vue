<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { Badge, Button } from '@swpu/ui'
import { ojScreens } from '@/data/onlineJudge'
import { useMessageArray } from '@/composables/useMessages'
import { useOnlineJudge } from '@/composables/useSiteEntries'
import { useScrollStage } from '@/composables/useScrollStage'
import SectionHeader from '@/components/common/SectionHeader.vue'
import ContentNotice from '@/components/common/ContentNotice.vue'
import OjScreen from '@/components/onlinejudge/OjScreen.vue'

interface Feature {
  index: string
  title: string
  text: string
}

const { t } = useI18n()
const props = withDefaults(defineProps<{ showHeader?: boolean }>(), { showHeader: true })
const titleLines = useMessageArray<string>('onlineJudge.titleLines')
const features = useMessageArray<Feature>('onlineJudge.features')
const { url: ojUrl, available: ojAvailable } = useOnlineJudge()

const { setStage, stageStyle, activeIndex, scrollMode, setActive } = useScrollStage(ojScreens.length)

const activeScreen = computed(() => ojScreens[activeIndex.value]!)
</script>

<template>
  <section id="onlinejudge" class="relative bg-navy-900 text-white surface-grid">
    <div v-if="props.showHeader" class="page-container pt-20 lg:pt-32">
      <SectionHeader
        :chapter="t('onlineJudge.chapter')"
        :label="t('onlineJudge.label')"
        :label-zh="t('onlineJudge.labelZh')"
        :title-lines="titleLines"
        :lead="t('onlineJudge.lead')"
        tone="dark"
      />
    </div>

    <!-- 产品舞台：桌面端滚动驱动切换占位屏，移动端点击切换 -->
    <div :ref="setStage" :style="stageStyle" class="relative">
      <div :class="scrollMode ? 'stage-sticky' : ''">
        <div class="page-container w-full py-6 lg:py-12">
          <div class="lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
            <!-- 移动端吸附在导航下方：点击功能项时占位屏仍在视野内 -->
            <div
              class="max-lg:sticky max-lg:top-[var(--header-h)] max-lg:z-10 max-lg:bg-navy-900 max-lg:pb-3 max-lg:surface-grid lg:order-2 lg:col-span-7"
            >
              <div class="rounded-panel border border-white/12 bg-navy-800/50 p-2 sm:p-3">
                <div class="relative aspect-[16/10] w-full">
                  <Transition name="screen" mode="out-in">
                    <OjScreen :key="activeScreen.id" :screen="activeScreen" class="absolute inset-0" />
                  </Transition>
                </div>
              </div>
            </div>

            <div class="max-lg:mt-8 lg:order-1 lg:col-span-5">
              <div class="flex items-center gap-3">
                <h3 class="text-sm font-semibold tracking-wide text-white">
                  {{ t('onlineJudge.featuresTitle') }}
                </h3>
                <Badge :variant="ojAvailable ? 'teal' : 'placeholderInverse'">
                  {{ ojAvailable ? t('onlineJudge.statusAvailable') : t('onlineJudge.status') }}
                </Badge>
              </div>

              <ul class="mt-6 border-t border-white/12">
                <li
                  v-for="(feature, index) in features"
                  :key="feature.index"
                  class="border-b border-white/12"
                >
                  <button
                    type="button"
                    class="flex w-full items-start gap-4 py-5 text-left"
                    :aria-expanded="index === activeIndex"
                    @click="setActive(index)"
                  >
                    <span
                      class="mt-1 text-xs font-semibold tabular-nums"
                      :class="index === activeIndex ? 'text-brand-teal' : 'text-mist'"
                    >
                      {{ feature.index }}
                    </span>
                    <span class="flex-1">
                      <span
                        class="block text-lg font-semibold transition-colors duration-200"
                        :class="index === activeIndex ? 'text-white' : 'text-mist hover:text-white'"
                      >
                        {{ feature.title }}
                      </span>
                      <span
                        class="mt-2 grid transition-[grid-template-rows] duration-300 ease-brand"
                        :class="index === activeIndex ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
                      >
                        <span class="overflow-hidden">
                          <span class="block text-sm leading-relaxed text-mist">{{ feature.text }}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="page-container pb-20 lg:pb-32">
      <ContentNotice :message="t('onlineJudge.notice')" tone="dark" />

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <Button v-if="ojAvailable" :href="ojUrl" size="lg" variant="inverse">
          {{ t('onlineJudge.visit') }}
          <ArrowUpRight class="size-4" aria-hidden="true" />
        </Button>
        <Button v-else size="lg" variant="outlineInverse" disabled aria-disabled="true">
          {{ t('onlineJudge.visitDisabled') }}
        </Button>

        <Button to="/onlinejudge" size="lg" variant="ghostInverse">
          {{ t('onlineJudge.detail') }}
        </Button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.screen-enter-active,
.screen-leave-active {
  transition:
    opacity 0.3s var(--ease-brand),
    transform 0.3s var(--ease-brand);
}

.screen-enter-from {
  opacity: 0;
  transform: translate3d(0, 12px, 0);
}

.screen-leave-to {
  opacity: 0;
  transform: translate3d(0, -8px, 0);
}

html[data-motion='off'] .screen-enter-active,
html[data-motion='off'] .screen-leave-active {
  transition: none;
}
</style>
