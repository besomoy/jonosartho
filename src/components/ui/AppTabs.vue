<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      class="rounded-full px-4 py-2 text-sm font-medium transition"
      :class="
        modelValue === tab.value
          ? 'bg-green-600 text-white shadow-soft'
          : 'bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-green-700'
      "
      @click="$emit('update:modelValue', tab.value)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
interface TabOption {
  label: string
  value: string
}

interface Props {
  tabs: TabOption[]
  modelValue: string
}

defineProps<Props>()

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>
