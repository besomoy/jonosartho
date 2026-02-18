<template>
  <div class="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
    <p class="text-xs font-semibold uppercase text-gray-500">{{ title }}</p>
    <p class="mt-2 text-2xl font-bold text-gray-900">{{ value }}</p>
    <p v-if="subtitle" class="mt-1 text-xs text-gray-500">{{ subtitle }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  value: string | number
  subtitle?: string
}

withDefaults(defineProps<Props>(), {
  subtitle: '',
})
</script>
