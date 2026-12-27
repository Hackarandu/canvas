<template>
  <div>
    <div class="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div class="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo :size="7" class="origin-left scale-90 sm:scale-100" />
        <SettingsLanguageToggle class="hidden sm:block" />
      </div>
    </div>
    <SettingsLanguageToggle class="fixed right-2 top-2 z-50 sm:hidden" />
    <LayoutNavbar class="fixed bottom-0 z-50 flex sm:bottom-auto sm:top-0" />
    <div class="pt-16 sm:mt-[72px] sm:pt-2">
      <slot />
    </div>
    <LayoutFooter />
  </div>
</template>
