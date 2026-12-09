<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowUpRight } from 'lucide-vue-next'
import { Button } from '@swpu/ui'
import { ACCENT_CLASS } from '@swpu/shared'
import { directions } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'
import { useMessageArray } from '@/composables/useMessages'
import { useScrollStage } from '@/composables/useScrollStage'
import SectionHeader from '@/components/common/SectionHeader.vue'
import DirectionArt from '@/components/directions/DirectionArt.vue'

const { t } = useI18n()
const { text } = useLocalized()
const titleLines = useMessageArray<string>('directions.titleLines')

const { setStage, stageStyle, activeIndex, progress, scrollMode, setActive } = useScrollStage(
  directions.length,
)

const active = computed(() => directions[activeIndex.value]!)

/** 当前方向在滚动进度中的完成度，用于列表底部的进度线 */
function itemProgress(index: number): number {
  if (!scrollMode.value) return index === activeIndex.value ? 1 : 0
  return Math.min(1, Math.max(0, progress.value * directions.length - index))
}
</script>

<template>
  <section id="directions" class="relative bg-surface">
    <div class="page-container pt-20 lg:pt-32">
      <SectionHeader
        :chapter="t('directions.chapter')"
        :label="t('directions.label')"
        :label-zh="t('directions.labelZh')"
        :title-lines="titleLines"
        :lead="t('directions.lead')"
      />
    </div>

    <!--
      桌面端：容器被拉长到 N 屏，内部 sticky，滚动进度决定当前方向。
      移动端或关闭动效：普通布局，点击列表切换。
    -->
    <div :ref="setStage" :style="stageStyle" class="relative">
      <div :class="scrollMode ? 'stage-sticky' : ''">
        <div class="page-container w-full py-6 lg:py-12">
          <div class="lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
            <!-- 视觉面板：移动端吸附在导航下方（点击列表项时仍可见），桌面端在右 -->
            <div
              class="max-lg:sticky max-lg:top-[var(--header-h)] max-lg:z-10 max-lg:bg-surface max-lg:pb-3 lg:order-2 lg:col-span-7"
            >
              <div class="relative aspect-[4/3] w-full lg:aspect-[5/4]">
                <Transition name="art" mode="out-in">
                  <DirectionArt
                    :key="active.slug"
                    :slug="active.slug"
                    :active="true"
                    class="absolute inset-0"
                  />
                </Transition>
              </div>
            </div>

            <!-- 方向列表 -->
            <div class="max-lg:mt-8 lg:order-1 lg:col-span-5">
              <ul class="border-t border-line">
                <li
                  v-for="(direction, index) in directions"
                  :key="direction.slug"
                  class="relative border-b border-line"
                >
                  <button
                    type="button"
                    class="group flex w-full items-start gap-4 py-5 text-left"
                    :aria-expanded="index === activeIndex"
                    @click="setActive(index)"
                  >
                    <span
                      class="mt-1 text-xs font-semibold tabular-nums"
                      :class="ACCENT_CLASS[direction.accent].text"
                    >
                      {{ direction.index }}
                    </span>

                    <span class="flex-1">
                      <span
                        class="block text-lg font-semibold transition-colors duration-200 lg:text-xl"
                        :class="
                          index === activeIndex
                            ? 'text-ink'
                            : 'text-ink-muted group-hover:text-ink'
                        "
                      >
                        {{ text(direction.name) }}
                      </span>
                      <span class="mt-0.5 block text-xs text-ink-muted">
                        {{ text(direction.localName) }}
                      </span>

                      <span
                        class="mt-3 grid transition-[grid-template-rows] duration-300 ease-brand"
                        :class="index === activeIndex ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
                      >
                        <span class="overflow-hidden">
                          <span class="block text-sm leading-relaxed text-ink-muted">
                            {{ text(direction.summary) }}
                          </span>
                          <span class="mt-3 flex flex-wrap gap-1.5">
                            <span
                              v-for="topic in direction.topics"
                              :key="topic.zh"
                              class="rounded-pill border border-line bg-white px-2.5 py-1 text-xs text-ink-muted"
                            >
                              {{ text(topic) }}
                            </span>
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>

                  <span
                    class="absolute bottom-0 left-0 h-px transition-[width] duration-200"
                    :class="ACCENT_CLASS[direction.accent].bg"
                    :style="{ width: `${itemProgress(index) * 100}%` }"
                    aria-hidden="true"
                  />
                </li>
              </ul>

              <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
                <Button :to="`/directions/${active.slug}`" variant="dark">
                  {{ t('directions.detailCta') }}
                  <ArrowUpRight class="size-4" aria-hidden="true" />
                </Button>
                <span class="text-xs text-ink-muted">
                  {{ scrollMode ? t('directions.scrollHint') : t('directions.tapHint') }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.art-enter-active,
.art-leave-active {
  transition:
    opacity 0.32s var(--ease-brand),
    transform 0.32s var(--ease-brand);
}

.art-enter-from {
  opacity: 0;
  transform: translate3d(0, 14px, 0);
}

.art-leave-to {
  opacity: 0;
  transform: translate3d(0, -8px, 0);
}

html[data-motion='off'] .art-enter-active,
html[data-motion='off'] .art-leave-active {
  transition: none;
}
</style>
