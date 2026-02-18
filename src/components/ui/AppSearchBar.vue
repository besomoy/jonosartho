<template>
  <form class="relative" @submit.prevent="$emit('submit')">
    <input
      :value="modelValue"
      :placeholder="placeholder"
      class="w-full rounded-full border border-gray-200 bg-gray-50 px-5 py-3 text-sm text-gray-800 focus:border-green-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button class="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold text-white">
      খুঁজুন
    </button>
  </form>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
}

withDefaults(defineProps<Props>(), {
  placeholder: 'সমস্যা, ক্যাটাগরি বা স্থান লিখে অনুসন্ধান করুন',
})

defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'submit'): void
}>()
</script>
