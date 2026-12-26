import type { Collections } from '@nuxt/content'

export type Training = Collections['treinamentos']

export async function useTreinamentos() {
  const { data: rawTrainings } = await useAsyncData('treinamentos', () =>
    queryCollection('treinamentos').all() as Promise<Training[]>,
  )

  const trainings = computed(() => rawTrainings.value ?? [])
  const getTraining = (slug: string) => trainings.value.find(training => training.slug === slug)

  return {
    trainings,
    getTraining,
  }
}
