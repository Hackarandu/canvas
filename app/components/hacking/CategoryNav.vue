<script setup lang="ts">
import { toHackingCategoryRoute, type HackingCategory } from '~/composables/useHackingCatalog'

const props = defineProps<{
  categories: HackingCategory[]
}>()

const route = useRoute()
const localePath = useLocalePath()
const { t } = useI18n()

const kafkaTrainingTo = computed(() => localePath('/treinamentos/apache-kafka'))

const links = computed(() => [
  { name: t('hacking.catalog'), to: localePath('/hacking') },
  ...props.categories.map(category => ({
    name: category.title,
    to: localePath(toHackingCategoryRoute(category.slug)),
  })),
  { name: t('hacking.kafka_training_title'), to: kafkaTrainingTo.value },
])
</script>

<template>
  <nav
    class="flex flex-wrap items-center gap-2"
    aria-label="Hackarandu"
  >
    <NuxtLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300"
      :class="route.path === link.to
        ? 'border-white/25 bg-white/10 text-white'
        : link.to === kafkaTrainingTo
          ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200 hover:border-emerald-300/60 hover:text-white'
          : 'border-white/10 bg-white/[0.02] text-muted hover:border-white/20 hover:text-white'"
    >
      {{ link.name }}
    </NuxtLink>
  </nav>
</template>
