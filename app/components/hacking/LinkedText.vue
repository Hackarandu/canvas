<script setup lang="ts">
const props = defineProps<{
  text: string
  enabled?: boolean
}>()

const localePath = useLocalePath()
const { t } = useI18n()
const kafkaTrainingTo = computed(() => localePath('/treinamentos/apache-kafka'))

const pattern = /Apache Kafka|\bKafka\b(?!\s+(?:Connect|Registry))/gi

const segments = computed(() => {
  if (props.enabled === false)
    return [{ value: props.text, isLink: false }]

  const result: { value: string, isLink: boolean }[] = []
  let lastIndex = 0

  for (const match of props.text.matchAll(pattern)) {
    const index = match.index ?? 0
    if (index > lastIndex)
      result.push({ value: props.text.slice(lastIndex, index), isLink: false })

    result.push({ value: match[0], isLink: true })
    lastIndex = index + match[0].length
  }

  if (lastIndex < props.text.length)
    result.push({ value: props.text.slice(lastIndex), isLink: false })

  return result
})
</script>

<template>
  <template
    v-for="(segment, index) in segments"
    :key="index"
  >
    <NuxtLink
      v-if="segment.isLink"
      :to="kafkaTrainingTo"
      :title="t('hacking.kafka_training_title')"
      class="font-medium text-emerald-200 underline decoration-emerald-400/40 underline-offset-4 transition hover:text-white hover:decoration-emerald-300"
    >
      {{ segment.value }}
    </NuxtLink>
    <template v-else>
      {{ segment.value }}
    </template>
  </template>
</template>
