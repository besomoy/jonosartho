<template>
  <header class="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
    <div class="container flex h-16 items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <button class="rounded-xl p-2 text-gray-600 hover:bg-gray-100 lg:hidden" @click="$emit('toggleMenu')">☰</button>
        <RouterLink to="/" class="text-2xl font-bold text-green-600">Jonosartho</RouterLink>
      </div>

      <div class="hidden flex-1 px-4 md:block">
        <slot name="center" />
      </div>

      <div class="flex items-center gap-2">
        <slot name="right" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
defineEmits<{
  (e: 'toggleMenu'): void
}>()
</script>
