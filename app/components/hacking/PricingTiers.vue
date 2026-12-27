<script setup lang="ts">
import { pricingTiers } from '~/utils/usePricing'

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div class="grid gap-4 md:grid-cols-3">
    <div
      v-for="tier in pricingTiers"
      :key="tier.id"
      class="relative flex flex-col gap-4 rounded-2xl border p-6"
      :class="tier.highlight
        ? 'border-emerald-400/40 bg-emerald-400/[0.06] shadow-lg shadow-emerald-500/10'
        : 'border-white/10 bg-white/[0.03]'"
    >
      <span
        v-if="tier.highlight"
        class="absolute right-4 top-4 rounded-md border border-emerald-400/40 bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300"
      >
        {{ t('hacking.pricing_featured') }}
      </span>

      <div class="space-y-1">
        <p class="font-mono text-[11px] uppercase tracking-widest text-muted">
          {{ t(`hacking.pricing_${tier.id}`) }}
        </p>
        <p class="flex items-baseline gap-2">
          <span class="font-mono text-sm text-white/60">{{ tier.unit }}</span>
          <span class="font-newsreader text-4xl italic text-white-shadow">{{ tier.price }}</span>
        </p>
        <p class="font-mono text-[11px] text-muted">{{ tier.period }}</p>
      </div>

      <ul class="space-y-2">
        <li
          v-for="feature in tier.features"
          :key="feature"
          class="flex items-start gap-2 text-xs leading-relaxed text-white/80"
        >
          <UIcon
            name="lucide:check"
            class="mt-0.5 size-3.5 shrink-0 text-emerald-400"
          />
          {{ feature }}
        </li>
      </ul>

      <NuxtLink
        :to="localePath('/contact')"
        class="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-white/90 transition hover:text-white"
      >
        {{ t('hacking.request_access') }}
        <UIcon
          name="lucide:arrow-up-right"
          class="size-4"
        />
      </NuxtLink>
    </div>
  </div>
</template>
