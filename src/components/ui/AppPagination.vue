<template>
  <div class="flex items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-3">
    <button
      class="rounded-xl border border-gray-200 px-3 py-1.5 text-sm text-gray-700 disabled:opacity-50"
      :disabled="currentPage <= 1"
      @click="emit('update:currentPage', currentPage - 1)"
    >
      পূর্ববর্তী
    </button>
    <p class="text-sm text-gray-600">পৃষ্ঠা {{ currentPage }} / {{ totalPages }}</p>
    <button
      class="rounded-xl border border-gray-200 px-3 py-1.5 text-sm text-gray-700 disabled:opacity-50"
      :disabled="currentPage >= totalPages"
      @click="emit('update:currentPage', currentPage + 1)"
    >
      পরবর্তী
    </button>
  </div>
</template>

<script setup lang="ts">
interface Props {
  currentPage: number
  totalPages: number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:currentPage', value: number): void
}>()
</script>
