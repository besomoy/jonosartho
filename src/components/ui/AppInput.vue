<template>
  <label class="flex w-full flex-col gap-2">
    <span v-if="label" class="text-sm font-medium text-gray-700">{{ label }}</span>
    <input
      :value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      class="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <span v-if="hint" class="text-xs text-gray-500">{{ hint }}</span>
    <span v-if="error" class="text-xs text-red-600">{{ error }}</span>
  </label>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  hint?: string
  error?: string
  type?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  hint: '',
  error: '',
  type: 'text',
  disabled: false,
})

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>
