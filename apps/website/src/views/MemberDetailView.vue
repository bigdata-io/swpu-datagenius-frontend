<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { Badge, Button } from '@swpu/ui'
import { DIRECTION_ACCENT } from '@swpu/shared'
import { getMember } from '@/data/members'
import { directions } from '@/data/directions'
import { useLocalized } from '@/composables/useLocalized'
import PageHero from '@/components/common/PageHero.vue'
import ContentNotice from '@/components/common/ContentNotice.vue'
import DirectionTag from '@/components/common/DirectionTag.vue'
import PlaceholderAvatar from '@/components/common/PlaceholderAvatar.vue'

const props = defineProps<{ id: string }>()

const { t } = useI18n()
const { text } = useLocalized()

const member = computed(() => getMember(props.id))
const direction = computed(() =>
  directions.find((item) => item.slug === member.value?.direction),
)
</script>

<template>
  <template v-if="member">
    <PageHero :eyebrow="t('nav.members')" :title="text(member.name)" :lead="text(member.role)">
      <div class="mt-8 flex flex-wrap items-center gap-4">
        <DirectionTag :slug="member.direction" tone="dark" />
        <Badge v-if="member.placeholder" variant="placeholderInverse">
          {{ t('members.placeholderBadge') }}
        </Badge>
      </div>
    </PageHero>

    <section class="bg-white py-14 lg:py-20">
      <div class="page-container grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-4">
          <div
            class="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-card border border-line bg-surface"
          >
            <img
              v-if="member.avatar"
              :src="member.avatar"
              :alt="text(member.name)"
              class="h-full w-full object-cover"
            />
            <PlaceholderAvatar
              v-else
              :seed="member.id"
              :accent="DIRECTION_ACCENT[member.direction]"
              :size="120"
            />
          </div>
          <p v-if="!member.avatar" class="mt-3 text-xs text-ink-muted">
            {{ t('members.photoPlaceholder') }}
          </p>
        </div>

        <div class="lg:col-span-8">
          <ContentNotice v-if="member.placeholder" :message="t('members.notice')" />

          <dl class="mt-8 divide-y divide-line border-y border-line">
            <div class="grid gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm text-ink-muted">{{ t('members.nameLabel') }}</dt>
              <dd class="text-sm text-ink sm:col-span-2">{{ text(member.name) }}</dd>
            </div>
            <div class="grid gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm text-ink-muted">{{ t('members.roleLabel') }}</dt>
              <dd class="text-sm text-ink sm:col-span-2">{{ text(member.role) }}</dd>
            </div>
            <div class="grid gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm text-ink-muted">{{ t('members.directionLabel') }}</dt>
              <dd class="text-sm text-ink sm:col-span-2">
                {{ direction ? text(direction.name) : t('common.tbd') }}
              </dd>
            </div>
            <div class="grid gap-1 py-4 sm:grid-cols-3">
              <dt class="text-sm text-ink-muted">{{ t('members.githubLabel') }}</dt>
              <dd class="text-sm sm:col-span-2">
                <a
                  v-if="member.github"
                  :href="member.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 text-brand-blue hover:underline"
                >
                  {{ member.github }}
                  <ArrowUpRight class="size-3.5" aria-hidden="true" />
                </a>
                <span v-else class="text-ink-muted">{{ t('common.tbd') }}</span>
              </dd>
            </div>
          </dl>

          <h2 class="mt-10 text-sm font-semibold tracking-wide text-ink">
            {{ t('members.bioLabel') }}
          </h2>
          <p class="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
            {{ text(member.bio) }}
          </p>

          <Button class="mt-10" to="/members" variant="outline">
            <ArrowLeft class="size-4" aria-hidden="true" />
            {{ t('members.backToList') }}
          </Button>
        </div>
      </div>
    </section>
  </template>

  <section v-else class="bg-white py-24 lg:py-32">
    <div class="page-container">
      <p class="text-lg text-ink">{{ t('members.notFound') }}</p>
      <Button class="mt-6" to="/members" variant="outline">
        <ArrowLeft class="size-4" aria-hidden="true" />
        {{ t('members.backToList') }}
      </Button>
    </div>
  </section>
</template>
