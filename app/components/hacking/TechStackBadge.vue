<script setup lang="ts">
const props = defineProps<{
  label: string
}>()

const localePath = useLocalePath()
const kafkaTrainingTo = computed(() => localePath('/treinamentos/apache-kafka'))
const isKafka = computed(() => props.label.trim().toLowerCase() === 'apache kafka')
</script>

<template>
  <NuxtLink
    v-if="isKafka"
    :to="kafkaTrainingTo"
    :title="$t('hacking.kafka_training_title')"
    :aria-label="`${label} · ${$t('hacking.kafka_training_title')}`"
    class="inline-flex items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] tracking-tight text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 transition hover:border-emerald-300/60 hover:text-white"
  >
    {{ label }}
    <UIcon
      name="lucide:arrow-up-right"
      class="size-3"
    />
  </NuxtLink>
  <span
    v-else
    class="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] tracking-tight text-white/75"
  >
    {{ label }}
  </span>
</template>
