<template>
  <aside class="h-full rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
    <p class="mb-4 px-2 text-lg font-bold text-green-700">Jonosartho</p>
    <nav class="space-y-1">
      <template v-for="item in items" :key="item.action ? item.label : item.to">
        <RouterLink
          v-if="!item.action"
          :to="item.to"
          class="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium transition"
          :class="route.path.startsWith(item.to) ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-100'"
        >
          <span>{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </RouterLink>

        <button
          v-else
          class="flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-left text-sm font-medium text-gray-600 transition hover:bg-gray-100"
          @click="$emit('action', item.action)"
        >
          <span>{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </button>
      </template>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

interface SidebarItem {
  label: string
  to: string
  icon?: string
  action?: string
}

interface Props {
  items: SidebarItem[]
}

defineProps<Props>()

defineEmits<{
  (e: 'action', action: string): void
}>()

const route = useRoute()
</script>
