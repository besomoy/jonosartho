<template>
  <span class="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
    📍 {{ label }}
  </span>
</template>

<script setup lang="ts">
interface Props {
  label: string
}

defineProps<Props>()
</script>
