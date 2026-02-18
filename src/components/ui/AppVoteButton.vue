<template>
  <button
    class="inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition"
    :class="active ? 'border-green-200 bg-green-50 text-green-700' : 'border-gray-200 bg-white text-gray-700 hover:border-green-200 hover:bg-green-50'"
    @click="$emit('click')"
  >
    <span>👍</span>
    <span>{{ count }}</span>
  </button>
</template>

<script setup lang="ts">
interface Props {
  count: number
  active?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false,
})

defineEmits<{
  (e: 'click'): void
}>()
</script>
