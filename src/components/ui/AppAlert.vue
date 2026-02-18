<template>
  <div :class="['rounded-2xl border px-4 py-3 text-sm', variantClass]">
    <p class="font-medium">{{ title }}</p>
    <p class="mt-1 text-xs opacity-90"><slot /></p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title: string
  variant?: 'success' | 'error' | 'warning' | 'info'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'info',
})

const variantClass = computed(() => {
  const map = {
    success: 'border-green-200 bg-green-50 text-green-700',
    error: 'border-red-200 bg-red-50 text-red-700',
    warning: 'border-yellow-200 bg-yellow-50 text-yellow-700',
    info: 'border-blue-200 bg-blue-50 text-blue-700',
  }

  return map[props.variant]
})
</script>
