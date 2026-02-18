<template>
  <label class="flex w-full flex-col gap-2">
    <span v-if="label" class="text-sm font-medium text-gray-700">{{ label }}</span>
    <select
      :value="modelValue"
      class="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </label>
</template>

<script setup lang="ts">
interface Option {
  label: string
  value: string | number
}

interface Props {
  modelValue: string | number
  label?: string
  placeholder?: string
  options: Option[]
}

withDefaults(defineProps<Props>(), {
  label: '',
  placeholder: 'Select an option',
})

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>
