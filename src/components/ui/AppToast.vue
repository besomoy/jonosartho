<template>
  <Transition name="fade">
    <div
      v-if="visible"
      :class="['fixed right-4 top-4 z-[70] min-w-[260px] rounded-2xl border px-4 py-3 text-sm shadow-soft', variantClass]"
    >
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="font-semibold">{{ title }}</p>
          <p class="mt-1 text-xs opacity-90">{{ message }}</p>
        </div>
        <button class="text-xs" @click="$emit('close')">Close</button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  visible: boolean
  title: string
  message: string
  type?: 'success' | 'error' | 'warning' | 'info'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'success',
})

defineEmits<{
  (e: 'close'): void
}>()

const variantClass = computed(() => {
  const map = {
    success: 'border-green-200 bg-green-50 text-green-700',
    error: 'border-red-200 bg-red-50 text-red-700',
    warning: 'border-yellow-200 bg-yellow-50 text-yellow-700',
    info: 'border-blue-200 bg-blue-50 text-blue-700',
  }
  return map[props.type]
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
