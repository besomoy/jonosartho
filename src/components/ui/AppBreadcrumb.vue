<template>
  <nav class="flex items-center gap-2 text-sm text-gray-500">
    <RouterLink
      v-for="(item, index) in items"
      :key="item.label"
      :to="item.to || '#'"
      class="hover:text-green-700"
      :class="index === items.length - 1 ? 'font-medium text-gray-900 pointer-events-none' : ''"
    >
      <span>{{ item.label }}</span>
      <span v-if="index < items.length - 1" class="mx-2">/</span>
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
interface BreadcrumbItem {
  label: string
  to?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>
