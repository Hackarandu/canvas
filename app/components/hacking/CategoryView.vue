<script setup lang="ts">
import { useHackingCatalog, type HackingCategory, type HackingItem } from '~/composables/useHackingCatalog'

const props = defineProps<{
  category: HackingCategory
}>()

const { t } = useI18n()
const localePath = useLocalePath()
const { categories } = await useHackingCatalog()

useHackingSeo({
  title: `${props.category.title} · Hackarandu EdTech`,
  description: props.category.description,
  keywords: ['Apache Kafka', 'treinamento Apache Kafka', props.category.title, 'Open Source', 'Software Livre', 'Hackarandu EdTech'],
  path: `/hacking/${props.category.slug.replace(/^hacking-/, '')}`,
  linkKafka: true,
})

const demoItem = ref<HackingItem | null>(null)
const demoOpen = ref(false)
const notifyItem = ref<HackingItem | null>(null)
const notifyOpen = ref(false)

function openDemo(item: HackingItem) {
  demoItem.value = item
  demoOpen.value = true
}

function openNotify(item: HackingItem) {
  notifyItem.value = item
  notifyOpen.value = true
}
</script>

<template>
  <div class="pb-16">
    <HackingCategoryHero
      :kicker="props.category.kicker"
      :title="props.category.title"
      :subtitle="props.category.subtitle"
      :description="props.category.description"
      :icon="props.category.icon"
      :stats="props.category.stats"
    />

    <div class="mx-auto max-w-7xl space-y-14 px-4 pt-10">
      <HackingCategoryNav :categories="categories" />

      <SpotlightCard
        v-if="props.category.relatedTraining"
        from="rgba(255,255,255,0.08)"
        :size="320"
        class="rounded-2xl border border-white/15 bg-gradient-to-r from-white/[0.06] to-transparent"
      >
        <NuxtLink
          :to="localePath(`/treinamentos/${props.category.relatedTraining.slug}`)"
          class="relative flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
        >
          <div class="space-y-2 sm:max-w-2xl">
            <span class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
              <UIcon
                name="lucide:terminal"
                class="size-3.5"
              />
              {{ t('hacking.related_training') }} · {{ props.category.relatedTraining.label }}
            </span>
            <p class="text-sm leading-relaxed text-white/85">
              {{ props.category.relatedTraining.callout }}
            </p>
          </div>
          <span class="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15">
            {{ t('hacking.view_training') }}
            <UIcon
              name="lucide:arrow-right"
              class="size-4"
            />
          </span>
        </NuxtLink>
      </SpotlightCard>

      <section class="space-y-6">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
            {{ t('hacking.catalog') }}
          </h2>
          <span class="font-mono text-xs text-muted">{{ props.category.items.length }} formações</span>
        </div>

        <div class="grid gap-5 lg:grid-cols-2">
          <HackingCourseCard
            v-for="item in props.category.items"
            :key="item.slug"
            :item="item"
            @notify="openNotify"
          />
        </div>
      </section>

      <section class="space-y-5">
        <div class="flex flex-wrap items-baseline justify-between gap-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
            {{ t('hacking.demo') }}
          </h2>
          <p class="font-mono text-xs text-muted">
            {{ t('hacking.watch_demo') }}
          </p>
        </div>

        <div class="grid gap-3 sm:grid-cols-2">
          <button
            v-for="item in props.category.items"
            :key="item.slug"
            type="button"
            class="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left transition hover:border-white/25 hover:bg-white/[0.06]"
            @click="openDemo(item)"
          >
            <span class="flex items-center gap-3">
              <UIcon
                name="lucide:play-circle"
                class="size-5 shrink-0 text-emerald-400"
              />
              <span class="space-y-0.5">
                <span class="block text-sm font-medium text-white/90">{{ item.demo.title }}</span>
                <span class="block font-mono text-[11px] text-muted">{{ item.title }}</span>
              </span>
            </span>
            <span class="shrink-0 font-mono text-xs text-muted">{{ item.demo.duration }}</span>
          </button>
        </div>
      </section>

      <section class="space-y-5">
        <h2 class="font-newsreader text-3xl italic text-white-shadow sm:text-4xl">
          {{ t('hacking.plans_title') }}
        </h2>
        <div class="grid gap-4 md:grid-cols-3">
          <HackingPricingCard plan="B2C" />
          <HackingPricingCard plan="B2B" />
          <HackingPricingCard plan="B2G" />
        </div>
      </section>
    </div>

    <HackingDemoPlayerModal
      v-if="demoItem"
      v-model:open="demoOpen"
      :demo="demoItem.demo"
      :status="demoItem.status"
      @notify="openNotify(demoItem)"
    />
    <HackingNotifyModal
      v-model:open="notifyOpen"
      :item="notifyItem"
    />
  </div>
</template>
