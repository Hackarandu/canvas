<script setup lang="ts">
import { toHackingCategoryRoute, useHackingCatalog } from '~/composables/useHackingCatalog'
import { useTreinamentos } from '~/composables/useTreinamentos'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const { getTraining } = await useTreinamentos()
const { categories } = await useHackingCatalog()

const training = getTraining(String(route.params.slug))

if (!training)
  throw createError({ statusCode: 404, statusMessage: t('hacking.not_found') })

useHackingSeo({
  title: `${training.title} · Hackarandu EdTech`,
  description: training.description,
  keywords: [
    training.technology,
    `treinamento ${training.technology}`,
    `curso ${training.technology}`,
    ...training.stack.slice(0, 5),
    'Open Source',
    'Software Livre',
    'Hackarandu EdTech',
  ],
  path: `/treinamentos/${training.slug}`,
  course: training,
})

const trainingCategories = computed(() =>
  training.categories
    .map(slug => categories.value.find(category => category.slug === slug))
    .filter(Boolean),
)

const demoOpen = ref(false)
const notifyOpen = ref(false)
</script>

<template>
  <div class="pb-16">
    <section class="relative overflow-hidden border-b border-white/5 px-4 pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(52,211,153,0.10),transparent_55%)]" />
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(255,255,255,0.08),transparent_45%)]" />

      <div class="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div class="space-y-6">
          <NuxtLink
            :to="localePath('/treinamentos')"
            class="inline-flex items-center gap-2 font-mono text-xs text-muted transition hover:text-white"
          >
            <UIcon
              name="lucide:arrow-left"
              class="size-3.5"
            />
            {{ t('hacking.trainings_title') }}
          </NuxtLink>

          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
              <UIcon
                name="lucide:graduation-cap"
                class="size-4 text-emerald-400/80"
              />
              {{ training.kicker }}
            </span>
            <HackingStatusBadge :status="training.status" />
          </div>

          <h1 class="font-newsreader text-4xl italic leading-[1.1] text-white-shadow sm:text-6xl">
            {{ training.title }}
          </h1>

          <p class="max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">
            {{ training.tagline }}
          </p>

          <div class="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
              @click="demoOpen = true"
            >
              <UIcon
                name="lucide:play-circle"
                class="size-4"
              />
              {{ t('hacking.watch_demo') }} · {{ training.demo.duration }}
            </button>

            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-md border border-white/10 px-6 py-2.5 text-sm text-white/80 transition hover:border-white/25 hover:text-white"
              @click="notifyOpen = true"
            >
              <UIcon
                name="lucide:bell"
                class="size-4"
              />
              {{ training.status === 'Disponível' ? t('hacking.request_access') : t('hacking.notify_me') }}
            </button>
          </div>
        </div>

        <div
          v-if="training.image"
          class="relative mx-auto w-full max-w-[680px] lg:ml-auto"
        >
          <div class="absolute -inset-4 rounded-[2rem] bg-emerald-500/10 blur-3xl" />
          <div class="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 shadow-2xl shadow-black/40 ring-1 ring-white/5">
            <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
            <img
              :src="training.image"
              :alt="`${training.technology} — Hackarandu EdTech`"
              class="block h-auto w-full"
              loading="eager"
              decoding="async"
            >
            <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.06),transparent_60%)]" />
          </div>
        </div>
      </div>
    </section>

    <div class="mx-auto grid max-w-7xl gap-10 px-4 pt-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <main class="space-y-12">
        <section class="grid gap-3 sm:grid-cols-2">
          <div
            v-for="meta in [
              { label: t('hacking.level'), value: training.level },
              { label: t('hacking.duration'), value: training.duration },
              { label: t('hacking.pace'), value: training.pace },
              { label: t('hacking.format'), value: training.format },
            ]"
            :key="meta.label"
            class="rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <p class="font-mono text-[10px] uppercase tracking-widest text-muted">
              {{ meta.label }}
            </p>
            <p class="mt-1.5 text-sm font-medium text-white/90">
              {{ meta.value }}
            </p>
          </div>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.about_training') }}
          </h2>
          <p class="text-sm leading-relaxed text-white/80">
            {{ training.description }}
          </p>
          <p
            v-if="training.about"
            class="inline-flex items-center gap-2 rounded-md border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 font-mono text-xs text-amber-200"
          >
            <UIcon
              name="lucide:gauge"
              class="size-3.5"
            />
            {{ training.about }}
          </p>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.outcomes') }}
          </h2>
          <ul class="space-y-3">
            <li
              v-for="outcome in training.outcomes"
              :key="outcome"
              class="flex items-start gap-3 text-sm leading-relaxed text-white/80"
            >
              <UIcon
                name="lucide:check"
                class="mt-0.5 size-4 shrink-0 text-emerald-400"
              />
              {{ outcome }}
            </li>
          </ul>
        </section>

        <section
          v-if="training.applicability || training.objective || training.audience?.length"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.applicability') }}
          </h2>
          <p
            v-if="training.applicability"
            class="text-sm leading-relaxed text-muted"
          >
            {{ training.applicability }}
          </p>

          <div
            v-if="training.objective"
            class="rounded-xl border border-white/10 bg-white/[0.03] p-5 space-y-2"
          >
            <p class="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
              {{ t('hacking.objective') }}
            </p>
            <p class="text-sm leading-relaxed text-white/80">
              {{ training.objective }}
            </p>
          </div>

          <div
            v-if="training.audience?.length"
            class="rounded-xl border border-white/10 bg-white/[0.03] p-5 space-y-3"
          >
            <p class="font-mono text-[10px] uppercase tracking-widest text-muted">
              {{ t('hacking.audience') }}
            </p>
            <ul class="space-y-2">
              <li
                v-for="item in training.audience"
                :key="item"
                class="flex items-start gap-2.5 text-sm leading-relaxed text-white/80"
              >
                <UIcon
                  name="lucide:user-round"
                  class="mt-0.5 size-4 shrink-0 text-white/50"
                />
                {{ item }}
              </li>
            </ul>
          </div>
        </section>

        <section
          v-if="training.nextClass"
          class="rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.06] p-6"
        >
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1">
              <p class="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                <UIcon
                  name="lucide:calendar-check"
                  class="size-4"
                />
                {{ t('hacking.next_class') }}
              </p>
              <p class="text-sm font-medium text-white/90">{{ training.nextClass.date }}</p>
              <p class="font-mono text-xs text-muted">{{ training.nextClass.location }}</p>
            </div>
            <NuxtLink
              :to="localePath('/contact')"
              class="inline-flex items-center gap-2 rounded-md border border-emerald-400/40 bg-emerald-400/15 px-5 py-2.5 text-sm font-medium text-emerald-100 transition hover:bg-emerald-400/25"
            >
              {{ t('hacking.enroll') }}
              <UIcon
                name="lucide:arrow-right"
                class="size-4"
              />
            </NuxtLink>
          </div>
        </section>

        <section
          v-if="trainingCategories.length"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.other_categories') }}
          </h2>
          <div class="grid gap-3 sm:grid-cols-2">
            <NuxtLink
              v-for="category in trainingCategories"
              :key="category!.slug"
              :to="localePath(toHackingCategoryRoute(category!.slug))"
              class="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.06]"
            >
              <UIcon
                :name="category!.icon"
                class="mt-0.5 size-4 shrink-0 text-white/70"
              />
              <span class="space-y-1">
                <span class="block text-sm font-medium text-white/90">{{ category!.title }}</span>
                <span class="block text-xs leading-relaxed text-muted">{{ category!.relatedTraining?.callout }}</span>
              </span>
              <UIcon
                name="lucide:arrow-up-right"
                class="ml-auto size-4 shrink-0 text-muted"
              />
            </NuxtLink>
          </div>
        </section>

        <section
          v-if="training.materials?.length"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.materials') }}
          </h2>
          <p class="text-sm leading-relaxed text-muted">
            {{ t('hacking.materials_intro') }}
          </p>
          <ul class="grid gap-3 sm:grid-cols-2">
            <li
              v-for="material in training.materials"
              :key="material"
              class="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/80"
            >
              <UIcon
                name="lucide:file-check-2"
                class="mt-0.5 size-4 shrink-0 text-emerald-400"
              />
              {{ material }}
            </li>
          </ul>
        </section>

        <section class="space-y-4">
          <div class="flex flex-wrap items-baseline justify-between gap-3">
            <h2 class="font-newsreader text-3xl italic text-white-shadow">
              {{ t('hacking.modules') }}
            </h2>
            <span class="font-mono text-xs text-muted">{{ training.duration }}</span>
          </div>
          <HackingModuleAccordion :modules="training.modules" />
        </section>

        <section
          v-if="training.eadModules?.length"
          class="space-y-4"
        >
          <div class="flex flex-wrap items-baseline justify-between gap-3">
            <h2 class="font-newsreader text-3xl italic text-white-shadow">
              {{ t('hacking.ead_modules') }}
            </h2>
            <span class="font-mono text-xs text-muted">EAD · On Demand</span>
          </div>
          <HackingModuleAccordion :modules="training.eadModules" />
        </section>

        <section
          v-if="training.eadOffer"
          class="rounded-2xl border border-white/10 bg-zinc-950/80 p-6 space-y-5"
        >
          <div class="flex flex-wrap items-baseline justify-between gap-3">
            <h2 class="font-newsreader text-3xl italic text-white-shadow">
              {{ t('hacking.ead_offer') }}
            </h2>
            <p class="flex items-baseline gap-2">
              <span class="font-mono text-xs text-muted line-through">{{ training.eadOffer.from }}</span>
              <span class="font-newsreader text-3xl italic text-emerald-300">{{ training.eadOffer.price }}</span>
            </p>
          </div>
          <p class="font-mono text-xs text-muted">{{ training.eadOffer.note }}</p>
          <ul class="grid gap-2 sm:grid-cols-2">
            <li
              v-for="item in training.eadOffer.includes"
              :key="item"
              class="flex items-start gap-2 text-sm leading-relaxed text-white/80"
            >
              <UIcon
                name="lucide:check"
                class="mt-0.5 size-4 shrink-0 text-emerald-400"
              />
              {{ item }}
            </li>
          </ul>
          <NuxtLink
            :to="localePath('/contact')"
            class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
          >
            {{ t('hacking.enroll') }}
            <UIcon
              name="lucide:arrow-right"
              class="size-4"
            />
          </NuxtLink>
        </section>

        <section
          v-if="training.methodology || training.modalities?.length"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.modalities') }}
          </h2>
          <p
            v-if="training.methodology"
            class="text-sm leading-relaxed text-muted"
          >
            {{ training.methodology }}
          </p>
          <div
            v-if="training.modalities?.length"
            class="grid gap-3 sm:grid-cols-3"
          >
            <div
              v-for="modality in training.modalities"
              :key="modality.name"
              class="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2"
            >
              <p class="text-sm font-medium text-white/90">{{ modality.name }}</p>
              <p class="text-xs leading-relaxed text-muted">{{ modality.description }}</p>
            </div>
          </div>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.prerequisites') }}
          </h2>
          <ul class="space-y-2.5">
            <li
              v-for="prerequisite in training.prerequisites"
              :key="prerequisite"
              class="flex items-start gap-3 text-sm leading-relaxed text-muted"
            >
              <UIcon
                name="lucide:chevron-right"
                class="mt-0.5 size-4 shrink-0 text-white/50"
              />
              {{ prerequisite }}
            </li>
          </ul>
        </section>

        <section
          v-if="training.requirements?.length"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.requirements') }}
          </h2>
          <ul class="space-y-2.5">
            <li
              v-for="requirement in training.requirements"
              :key="requirement"
              class="flex items-start gap-3 text-sm leading-relaxed text-muted"
            >
              <UIcon
                name="lucide:chevron-right"
                class="mt-0.5 size-4 shrink-0 text-white/50"
              />
              {{ requirement }}
            </li>
          </ul>
        </section>

        <section
          v-if="training.hardwareRequirements?.length"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.hardware_requirements') }}
          </h2>
          <ul class="grid gap-3 sm:grid-cols-2">
            <li
              v-for="req in training.hardwareRequirements"
              :key="req"
              class="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/80"
            >
              <UIcon
                name="lucide:cpu"
                class="mt-0.5 size-4 shrink-0 text-white/50"
              />
              {{ req }}
            </li>
          </ul>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.stack') }}
          </h2>
          <div class="flex flex-wrap gap-2">
            <HackingTechStackBadge
              v-for="tech in training.stack"
              :key="tech"
              :label="tech"
            />
          </div>
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.pricing_title') }}
          </h2>
          <HackingPricingTiers />
        </section>

        <section class="space-y-4">
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.demo') }}
          </h2>
          <SpotlightCard
            from="rgba(255,255,255,0.08)"
            :size="300"
            class="rounded-2xl border border-slate-800 bg-zinc-950/80"
          >
            <div class="relative space-y-4 p-6">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <span class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-300">
                  <UIcon
                    name="lucide:play-circle"
                    class="size-4"
                  />
                  {{ training.demo.duration }}
                </span>
                <HackingStatusBadge :status="training.status" />
              </div>

              <h3 class="font-newsreader text-2xl italic text-white-shadow">
                {{ training.demo.title }}
              </h3>
              <p class="text-sm leading-relaxed text-white/80">
                {{ training.demo.summary }}
              </p>

              <div class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p class="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {{ t('hacking.demo_lab') }}
                </p>
                <p class="text-sm leading-relaxed text-muted">
                  {{ training.demo.lab }}
                </p>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/15"
                  @click="demoOpen = true"
                >
                  <UIcon
                    name="lucide:play"
                    class="size-4"
                  />
                  {{ t('hacking.watch_demo') }}
                </button>
                <ULink
                  :to="training.demo.repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 font-mono text-xs text-white/70 transition hover:text-white"
                >
                  <UIcon
                    name="lucide:github"
                    class="size-4"
                  />
                  {{ t('hacking.demo_repo') }}
                  <UIcon
                    name="lucide:external-link"
                    class="size-3.5"
                  />
                </ULink>
              </div>
            </div>
          </SpotlightCard>
        </section>

        <section
          v-if="training.instructor"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.instructor') }}
          </h2>
          <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
            <div class="flex items-center gap-4">
              <span class="flex size-12 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 font-newsreader text-xl italic text-emerald-300">
                {{ training.instructor.name.slice(0, 1) }}
              </span>
              <div>
                <p class="text-base font-medium text-white/90">{{ training.instructor.name }}</p>
                <p class="text-xs text-muted">{{ training.instructor.role }}</p>
              </div>
            </div>
            <ul class="space-y-2">
              <li
                v-for="line in training.instructor.bio"
                :key="line"
                class="flex items-start gap-2.5 text-sm leading-relaxed text-white/75"
              >
                <UIcon
                  name="lucide:chevron-right"
                  class="mt-0.5 size-4 shrink-0 text-emerald-400/70"
                />
                {{ line }}
              </li>
            </ul>
          </div>
        </section>

        <section
          v-if="training.differentials?.length"
          class="space-y-4"
        >
          <h2 class="font-newsreader text-3xl italic text-white-shadow">
            {{ t('hacking.differentials') }}
          </h2>
          <ul class="grid gap-3 sm:grid-cols-2">
            <li
              v-for="item in training.differentials"
              :key="item"
              class="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/80"
            >
              <UIcon
                name="lucide:sparkles"
                class="mt-0.5 size-4 shrink-0 text-emerald-400"
              />
              {{ item }}
            </li>
          </ul>
        </section>
      </main>

      <aside class="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div class="rounded-2xl border border-white/10 bg-zinc-950/90 p-6">
          <p class="font-mono text-[11px] uppercase tracking-widest text-muted">
            {{ t('hacking.subscription') }}
          </p>
          <h2 class="mt-2 font-newsreader text-2xl italic text-white-shadow">
            {{ t('hacking.plans') }}
          </h2>

          <p class="mt-3 text-sm leading-relaxed text-muted">
            {{ training.access.note }}
          </p>

          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="plan in training.access.plans"
              :key="plan"
              class="rounded-md border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/80"
            >
              {{ plan }}
            </span>
          </div>

          <p
            v-if="training.access.kitInex"
            class="mt-4 inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300"
          >
            <UIcon
              name="lucide:landmark"
              class="size-3.5"
            />
            {{ t('hacking.kit_inex') }}
          </p>

          <button
            type="button"
            class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/15"
            @click="notifyOpen = true"
          >
            <UIcon
              name="lucide:arrow-right"
              class="size-4"
            />
            {{ training.status === 'Disponível' ? t('hacking.request_access') : t('hacking.notify_me') }}
          </button>
        </div>

        <NuxtLink
          :to="localePath('/contact')"
          class="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-white/80 transition hover:border-white/20 hover:text-white"
        >
          Falar com a equipe Hackarandu
          <UIcon
            name="lucide:arrow-up-right"
            class="size-4"
          />
        </NuxtLink>
      </aside>
    </div>

    <HackingDemoPlayerModal
      v-model:open="demoOpen"
      :demo="training.demo"
      :status="training.status"
      @notify="notifyOpen = true"
    />
    <HackingNotifyModal
      v-model:open="notifyOpen"
      :title="training.title"
    />
  </div>
</template>
