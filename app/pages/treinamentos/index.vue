<script setup lang="ts">
import { toHackingCategoryRoute, useHackingCatalog } from '~/composables/useHackingCatalog'
import { useTreinamentos } from '~/composables/useTreinamentos'

const { t } = useI18n()
const localePath = useLocalePath()
const { trainings } = await useTreinamentos()
const { categories } = await useHackingCatalog()

useHackingSeo({
  title: 'Treinamentos · Hackarandu EdTech',
  description: 'Treinamentos hands-on em tecnologias Open Source e Software Livre para profissionais sêniores, com aula de demonstração e planos B2C, B2B e B2G. Inclui Apache Kafka em Produção.',
  keywords: ['Apache Kafka', 'treinamento Apache Kafka', 'treinamentos Open Source', 'formação sênior Software Livre', 'Hackarandu EdTech'],
  path: '/treinamentos',
  linkKafka: true,
})
</script>

<template>
  <div class="pb-16">
    <HackingCategoryHero
      :kicker="t('hacking.hub_kicker')"
      :title="t('hacking.trainings_title')"
      :subtitle="t('hacking.trainings_subtitle')"
      icon="lucide:graduation-cap"
    >
      <template #actions>
        <NuxtLink
          :to="localePath('/hacking')"
          class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
        >
          {{ t('hacking.categories') }}
          <UIcon
            name="lucide:arrow-right"
            class="size-4"
          />
        </NuxtLink>
      </template>
    </HackingCategoryHero>

    <div class="mx-auto max-w-7xl space-y-12 px-4 pt-10">
      <section class="space-y-6">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
            {{ t('hacking.catalog') }}
          </h2>
          <span class="font-mono text-xs text-muted">{{ trainings.length }} treinamentos</span>
        </div>

        <div class="grid gap-5 lg:grid-cols-2">
          <SpotlightCard
            v-for="training in trainings"
            :key="training.slug"
            as="article"
            from="rgba(255,255,255,0.08)"
            :size="320"
            class="rounded-2xl border border-slate-800 bg-zinc-950/80 transition-colors duration-300 hover:border-white/20"
          >
            <div class="relative flex h-full flex-col gap-5 p-6 sm:p-7">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <span class="font-mono text-[11px] uppercase tracking-widest text-muted">
                  {{ training.kicker }}
                </span>
                <HackingStatusBadge :status="training.status" />
              </div>

              <div class="space-y-3">
                <h3 class="font-newsreader text-2xl italic leading-tight text-white-shadow sm:text-3xl">
                  {{ training.title }}
                </h3>
                <p class="text-sm leading-relaxed text-muted">
                  <HackingLinkedText :text="training.tagline" />
                </p>
              </div>

              <div class="flex flex-wrap gap-1.5">
                <HackingTechStackBadge
                  v-for="tech in training.stack.slice(0, 5)"
                  :key="tech"
                  :label="tech"
                />
              </div>

              <div class="mt-auto space-y-4 border-t border-white/5 pt-4">
                <div class="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
                  <span class="inline-flex items-center gap-1.5">
                    <UIcon
                      name="lucide:clock"
                      class="size-3.5"
                    />
                    {{ training.duration }}
                  </span>
                  <span class="inline-flex items-center gap-1.5">
                    <UIcon
                      name="lucide:calendar-days"
                      class="size-3.5"
                    />
                    {{ training.pace }}
                  </span>
                  <span class="inline-flex items-center gap-1.5 text-white/70">
                    <UIcon
                      name="lucide:play-circle"
                      class="size-3.5"
                    />
                    {{ training.demo.duration }}
                  </span>
                </div>

                <div class="space-y-2">
                  <p class="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {{ t('hacking.other_categories') }}
                  </p>
                  <div class="flex flex-wrap gap-2">
                    <NuxtLink
                      v-for="slug in training.categories"
                      :key="slug"
                      :to="localePath(toHackingCategoryRoute(slug))"
                      class="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-white/75 transition hover:border-white/25 hover:text-white"
                    >
                      {{ categories.find(category => category.slug === slug)?.title ?? slug }}
                    </NuxtLink>
                  </div>
                </div>

                <NuxtLink
                  :to="localePath(`/treinamentos/${training.slug}`)"
                  class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
                >
                  {{ t('hacking.view_training') }}
                  <UIcon
                    name="lucide:arrow-right"
                    class="size-4"
                  />
                </NuxtLink>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  </div>
</template>
