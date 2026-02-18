<template>
  <div
    class="rounded-3xl border border-dashed border-gray-300 bg-gray-50/50 p-6 text-center"
    @drop.prevent="onDrop"
    @dragover.prevent
  >
    <input ref="inputRef" type="file" accept="image/*" class="hidden" @change="onChange" />
    <p class="text-sm font-medium text-gray-700">ছবি ড্র্যাগ করুন বা</p>
    <button type="button" class="mt-2 rounded-xl bg-green-600 px-3 py-2 text-sm text-white" @click="inputRef?.click()">
      ফাইল নির্বাচন
    </button>
    <div v-if="modelValue" class="mt-4">
      <img :src="modelValue" alt="preview" class="mx-auto h-40 w-full max-w-sm rounded-2xl object-cover" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Props {
  modelValue?: string
}

withDefaults(defineProps<Props>(), {
  modelValue: '',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)

const readFile = (file: File) => {
  const reader = new FileReader()
  reader.onload = () => {
    emit('update:modelValue', String(reader.result || ''))
  }
  reader.readAsDataURL(file)
}

const onChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  readFile(file)
}

const onDrop = (event: DragEvent) => {
  const file = event.dataTransfer?.files?.[0]
  if (!file) return
  readFile(file)
}
</script>
