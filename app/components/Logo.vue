<script setup lang="ts">
const { appName } = useAppConfig()

withDefaults(defineProps<{
  isText?: boolean
  size?: number
}>(), {
  isText: false,
  size: 8,
})
</script>

<template>
  <NuxtLinkLocale
    to="/"
    class="group flex shrink-0 items-center"
    aria-label="Go back to home page"
  >
    <span class="inline-flex items-center rounded-md bg-white/95 px-2 py-1 shadow-sm ring-1 ring-white/10 transition-all duration-300 group-hover:bg-white group-hover:shadow-md group-hover:shadow-emerald-500/10">
      <img
        src="/assets/logo-hackarandu.svg"
        :alt="appName"
        class="block h-auto w-auto"
        :style="{ height: `${size * 0.25}rem` }"
        draggable="false"
      >
    </span>
    <span
      v-if="isText"
      class="ml-2 text-xs font-semibold tracking-wide text-white/80"
    >
      {{ appName }}
    </span>
  </NuxtLinkLocale>
</template>
