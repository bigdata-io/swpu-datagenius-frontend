<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { Button } from '@swpu/ui'
import { DIRECTION_ACCENT } from '@swpu/shared'
import { getMember } from '@/data/members'
import { useLocalized } from '@/composables/useLocalized'
import PageHero from '@/components/common/PageHero.vue'
import PlaceholderAvatar from '@/components/common/PlaceholderAvatar.vue'

const props = defineProps<{ id: string }>()

const { t } = useI18n()
const { text } = useLocalized()

const member = computed(() => getMember(props.id))
</script>

<template>
  <div class="page-root">
    <template v-if="member">
      <PageHero
        :eyebrow="t('nav.members')"
        :title="text(member.name)"
        :lead="t('members.gradeLabel', { grade: member.grade })"
      >
      </PageHero>

      <section class="bg-white py-14 lg:py-20">
        <div class="page-container grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-4">
            <div
              class="mx-auto flex aspect-square w-full max-w-[240px] items-center justify-center overflow-hidden rounded-full border border-line bg-surface"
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
                :size="240"
                class="h-full w-full"
              />
            </div>
          </div>

          <div class="lg:col-span-8">
            <dl class="mt-8 divide-y divide-line border-y border-line">
              <div class="grid gap-1 py-4 sm:grid-cols-3">
                <dt class="text-sm text-ink-muted">{{ t('members.nameLabel') }}</dt>
                <dd class="text-sm text-ink sm:col-span-2">{{ text(member.name) }}</dd>
              </div>
              <div class="grid gap-1 py-4 sm:grid-cols-3">
                <dt class="text-sm text-ink-muted">{{ t('members.introLabel') }}</dt>
                <dd class="text-sm text-ink sm:col-span-2">
                  {{ text(member.intro) }}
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
                </dd>
              </div>
            </dl>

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
  </div>
</template>
