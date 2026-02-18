<template>
  <div class="relative" ref="root">
    <button
      class="flex w-full items-center justify-between rounded-2xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
      @click="open = !open"
    >
      <span>{{ selectedLabel || placeholder }}</span>
      <span>▾</span>
    </button>
    <div v-if="open" class="absolute z-20 mt-2 w-full rounded-2xl border border-gray-100 bg-white p-2 shadow-soft">
      <button
        v-for="option in options"
        :key="String(option.value)"
        class="w-full rounded-xl px-3 py-2 text-left text-sm text-gray-700 hover:bg-green-50"
        @click="select(option.value)"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

interface Option {
  label: string
  value: string | number
}

interface Props {
  modelValue: string | number
  options: Option[]
  placeholder?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Select an option',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const root = ref<HTMLElement | null>(null)
const open = ref(false)

const selectedLabel = computed(() => props.options.find((item) => item.value === props.modelValue)?.label)

const onClickOutside = (event: MouseEvent) => {
  if (!root.value?.contains(event.target as Node)) {
    open.value = false
  }
}

const select = (value: string | number) => {
  emit('update:modelValue', value)
  open.value = false
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
})
</script>
