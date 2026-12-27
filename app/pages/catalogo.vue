<script setup lang="ts">
import { toHackingCategoryRoute, toHackingItemRoute, useHackingCatalog, type HackingCategorySlug, type HackingItem } from '~/composables/useHackingCatalog'
import { useTreinamentos } from '~/composables/useTreinamentos'

type ProductType = 'all' | 'training' | 'program'

type CatalogEntry = {
  key: string
  kind: 'training' | 'program'
  title: string
  tagline: string
  level: string
  duration: string
  status: string
  stack: string[]
  to: string
  categories: HackingCategorySlug[]
  categoryLabel: string
  featured?: boolean
}

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()

const { categories, items } = await useHackingCatalog()
const { trainings } = await useTreinamentos()

useHackingSeo({
  title: `${t('hacking.catalog_title')} · Hackarandu EdTech`,
  description: t('hacking.catalog_subtitle'),
  keywords: ['catálogo Hackarandu', 'treinamentos Open Source', 'Apache Kafka', 'formações Software Livre'],
  path: '/catalogo',
  linkKafka: true,
})

const categoryMeta: Record<HackingCategorySlug, { label: string, icon: string }> = {
  'hacking-tracks': { label: 'Hacking Tracks', icon: 'lucide:route' },
  'hacking-career': { label: 'Hacking Career', icon: 'lucide:trending-up' },
  'hacking-camp': { label: 'Hacking Camp', icon: 'lucide:tent' },
  'hacking-f1': { label: 'Hacking F1', icon: 'lucide:zap' },
}

const entries = computed<CatalogEntry[]>(() => {
  const trainingEntries: CatalogEntry[] = trainings.value.map(training => ({
    key: `training:${training.slug}`,
    kind: 'training',
    title: training.title,
    tagline: training.tagline,
    level: training.level,
    duration: training.duration,
    status: training.status,
    stack: training.stack ?? [],
    to: localePath(`/treinamentos/${training.slug}`),
    categories: (training.categories ?? []) as HackingCategorySlug[],
    categoryLabel: t('hacking.type_training'),
    featured: training.featured,
  }))

  const programEntries: CatalogEntry[] = items.value.map((item: HackingItem) => ({
    key: `program:${item.slug}`,
    kind: 'program',
    title: item.title,
    tagline: item.tagline,
    level: item.level,
    duration: item.duration,
    status: item.status,
    stack: item.stack ?? [],
    to: localePath(toHackingItemRoute(item.category, item.slug)),
    categories: [item.category as HackingCategorySlug],
    categoryLabel: categoryMeta[item.category as HackingCategorySlug]?.label ?? item.category,
    featured: item.featured,
  }))

  return [...trainingEntries, ...programEntries]
})

const q = ref(typeof route.query.q === 'string' ? route.query.q : '')
const product = ref<ProductType>((['all', 'training', 'program'] as const).includes(route.query.product as ProductType) ? (route.query.product as ProductType) : 'all')
const level = ref(typeof route.query.level === 'string' ? route.query.level : 'all')
const selectedCategories = ref<HackingCategorySlug[]>(
  typeof route.query.area === 'string' ? route.query.area.split(',').filter((v): v is HackingCategorySlug => v in categoryMeta) : [],
)
const selectedTechs = ref<string[]>(
  typeof route.query.tech === 'string' ? route.query.tech.split(',').filter(Boolean) : [],
)

watch([q, product, level, selectedCategories, selectedTechs], () => {
  const query: Record<string, string> = {}
  if (q.value) query.q = q.value
  if (product.value !== 'all') query.product = product.value
  if (level.value !== 'all') query.level = level.value
  if (selectedCategories.value.length) query.area = selectedCategories.value.join(',')
  if (selectedTechs.value.length) query.tech = selectedTechs.value.join(',')
  router.replace({ query })
}, { deep: true })

const levels = computed(() => Array.from(new Set(entries.value.map(e => e.level))).sort((a, b) => a.localeCompare(b, 'pt-BR')))

const technologies = computed(() => {
  const counts = new Map<string, number>()
  for (const e of entries.value) {
    for (const tech of e.stack) counts.set(tech, (counts.get(tech) ?? 0) + 1)
  }
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name, count]) => ({ name, count }))
})

const activeFilterCount = computed(() =>
  (q.value ? 1 : 0) + (product.value !== 'all' ? 1 : 0) + (level.value !== 'all' ? 1 : 0) + selectedCategories.value.length + selectedTechs.value.length,
)

function toggleCategory(slug: HackingCategorySlug) {
  const i = selectedCategories.value.indexOf(slug)
  if (i === -1) selectedCategories.value.push(slug)
  else selectedCategories.value.splice(i, 1)
}

function toggleTech(name: string) {
  const i = selectedTechs.value.indexOf(name)
  if (i === -1) selectedTechs.value.push(name)
  else selectedTechs.value.splice(i, 1)
}

function clearFilters() {
  q.value = ''
  product.value = 'all'
  level.value = 'all'
  selectedCategories.value = []
  selectedTechs.value = []
}

const normalized = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

const filtered = computed(() => {
  const term = normalized(q.value.trim())
  return entries.value.filter((e) => {
    if (product.value !== 'all' && e.kind !== product.value) return false
    if (level.value !== 'all' && e.level !== level.value) return false
    if (selectedCategories.value.length && !e.categories.some(c => selectedCategories.value.includes(c))) return false
    if (selectedTechs.value.length && !selectedTechs.value.some(tech => e.stack.includes(tech))) return false
    if (term) {
      const hay = normalized([e.title, e.tagline, e.level, e.categoryLabel, ...e.stack].join(' '))
      if (!hay.includes(term)) return false
    }
    return true
  })
})

const productOptions = computed<{ value: ProductType, label: string }[]>(() => [
  { value: 'all', label: t('hacking.all') },
  { value: 'training', label: t('hacking.type_training') },
  { value: 'program', label: t('hacking.type_program') },
])
</script>

<template>
  <div class="pb-16">
    <HackingCategoryHero
      :kicker="t('hacking.hub_kicker')"
      :title="t('hacking.catalog_title')"
      :subtitle="t('hacking.catalog_subtitle')"
      icon="lucide:library-big"
    />

    <div class="mx-auto max-w-7xl px-4 pt-10">
      <div class="flex flex-col gap-8 lg:flex-row">
        <!-- Sidebar filters -->
        <aside class="w-full shrink-0 lg:w-72">
          <div class="rounded-2xl border border-white/10 bg-zinc-950/70 p-5 lg:sticky lg:top-24">
            <div class="flex items-center justify-between gap-3">
              <h2 class="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/80">
                <UIcon name="lucide:sliders-horizontal" class="size-4" />
                {{ t('hacking.filters') }}
                <span v-if="activeFilterCount" class="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">{{ activeFilterCount }}</span>
              </h2>
              <button
                v-if="activeFilterCount"
                type="button"
                class="text-xs text-muted transition hover:text-white"
                @click="clearFilters"
              >
                {{ t('hacking.clear_filters') }}
              </button>
            </div>

            <div class="mt-6 space-y-6">
              <!-- Product -->
              <div class="space-y-3">
                <p class="font-mono text-[10px] uppercase tracking-widest text-muted">{{ t('hacking.product') }}</p>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="opt in productOptions"
                    :key="opt.value"
                    type="button"
                    class="rounded-md border px-3 py-1.5 text-xs transition"
                    :class="product === opt.value ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200' : 'border-white/10 bg-white/[0.03] text-muted hover:border-white/25 hover:text-white'"
                    @click="product = opt.value"
                  >
                    {{ opt.label }}
                  </button>
                </div>
              </div>

              <!-- Area of interest -->
              <div class="space-y-3">
                <p class="font-mono text-[10px] uppercase tracking-widest text-muted">{{ t('hacking.interest_area') }}</p>
                <div class="space-y-2">
                  <label
                    v-for="cat in categories"
                    :key="cat.slug"
                    class="flex cursor-pointer items-center gap-3 text-sm text-white/80"
                  >
                    <input
                      type="checkbox"
                      class="size-4 rounded border-white/20 bg-white/5 text-emerald-400 accent-emerald-400"
                      :checked="selectedCategories.includes(cat.slug)"
                      @change="toggleCategory(cat.slug)"
                    >
                    <UIcon :name="categoryMeta[cat.slug].icon" class="size-4 text-muted" />
                    <span>{{ cat.title }}</span>
                  </label>
                </div>
              </div>

              <!-- Level -->
              <div class="space-y-3">
                <p class="font-mono text-[10px] uppercase tracking-widest text-muted">{{ t('hacking.level') }}</p>
                <select
                  v-model="level"
                  class="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/85 outline-none transition focus:border-emerald-400/40"
                >
                  <option value="all" class="bg-zinc-950">{{ t('hacking.all_levels') }}</option>
                  <option
                    v-for="lvl in levels"
                    :key="lvl"
                    :value="lvl"
                    class="bg-zinc-950"
                  >
                    {{ lvl }}
                  </option>
                </select>
              </div>

              <!-- Technology -->
              <div class="space-y-3">
                <p class="font-mono text-[10px] uppercase tracking-widest text-muted">{{ t('hacking.technology') }}</p>
                <div class="max-h-64 space-y-2 overflow-y-auto pr-1">
                  <label
                    v-for="tech in technologies"
                    :key="tech.name"
                    class="flex cursor-pointer items-center justify-between gap-3 text-sm text-white/80"
                  >
                    <span class="flex items-center gap-3">
                      <input
                        type="checkbox"
                        class="size-4 rounded border-white/20 bg-white/5 accent-emerald-400"
                        :checked="selectedTechs.includes(tech.name)"
                        @change="toggleTech(tech.name)"
                      >
                      <span class="truncate">{{ tech.name }}</span>
                    </span>
                    <span class="font-mono text-[10px] text-muted">{{ tech.count }}</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- Results -->
        <main class="min-w-0 flex-1 space-y-5">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="relative w-full sm:max-w-md">
              <UIcon name="lucide:search" class="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                v-model="q"
                type="search"
                :placeholder="t('hacking.search_placeholder')"
                class="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-muted outline-none transition focus:border-emerald-400/40"
              >
            </div>
            <p class="font-mono text-xs text-muted">
              <span class="text-white/80">{{ filtered.length }}</span>
              {{ filtered.length === 1 ? t('hacking.result') : t('hacking.results') }}
            </p>
          </div>

          <div
            v-if="filtered.length"
            class="grid gap-4 md:grid-cols-2"
          >
            <SpotlightCard
              v-for="entry in filtered"
              :key="entry.key"
              as="article"
              from="rgba(255,255,255,0.07)"
              :size="300"
              class="rounded-2xl border border-slate-800 bg-zinc-950/80 transition-colors duration-300 hover:border-white/20"
            >
              <NuxtLink :to="entry.to" class="relative flex h-full flex-col gap-4 p-6">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                    <span class="rounded bg-white/5 px-2 py-0.5" :class="entry.kind === 'training' ? 'text-emerald-300' : 'text-white/70'">
                      {{ entry.kind === 'training' ? t('hacking.type_training') : entry.categoryLabel }}
                    </span>
                  </span>
                  <HackingStatusBadge :status="entry.status" />
                </div>

                <div class="space-y-2">
                  <h3 class="font-newsreader text-2xl italic leading-tight text-white-shadow">
                    {{ entry.title }}
                  </h3>
                  <p class="text-sm leading-relaxed text-muted line-clamp-2">
                    {{ entry.tagline }}
                  </p>
                </div>

                <div class="flex flex-wrap gap-1.5">
                  <HackingTechStackBadge
                    v-for="tech in entry.stack.slice(0, 4)"
                    :key="tech"
                    :label="tech"
                  />
                  <span
                    v-if="entry.stack.length > 4"
                    class="inline-flex items-center rounded-md border border-white/5 px-2 py-1 font-mono text-[10px] text-muted"
                  >+{{ entry.stack.length - 4 }}</span>
                </div>

                <div class="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/5 pt-4 font-mono text-xs text-muted">
                  <span class="inline-flex items-center gap-1.5"><UIcon name="lucide:signal" class="size-3.5" />{{ entry.level }}</span>
                  <span class="inline-flex items-center gap-1.5"><UIcon name="lucide:clock" class="size-3.5" />{{ entry.duration }}</span>
                  <span class="ml-auto inline-flex items-center gap-1 text-white/80">
                    {{ t('hacking.view_details') }} <UIcon name="lucide:arrow-right" class="size-3.5" />
                  </span>
                </div>
              </NuxtLink>
            </SpotlightCard>
          </div>

          <div
            v-else
            class="rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-14 text-center"
          >
            <UIcon name="lucide:search-x" class="mx-auto size-8 text-muted" />
            <p class="mt-4 text-sm text-muted">{{ t('hacking.no_results') }}</p>
            <button
              type="button"
              class="mt-4 rounded-md border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:bg-white/5"
              @click="clearFilters"
            >
              {{ t('hacking.clear_filters') }}
            </button>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>
