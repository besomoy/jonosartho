<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4" @click.self="emit('close')">
      <div class="w-full max-w-2xl rounded-3xl border border-gray-100 bg-white p-6 shadow-soft">
        <div class="mb-4 flex items-center justify-between">
          <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
          <button class="rounded-xl p-2 text-gray-500 hover:bg-gray-100" @click="emit('close')">✕</button>
        </div>
        <div>
          <slot />
        </div>
        <div v-if="$slots.footer" class="mt-6 flex justify-end gap-2">
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  open: boolean
  title?: string
}

withDefaults(defineProps<Props>(), {
  title: '',
})

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>
