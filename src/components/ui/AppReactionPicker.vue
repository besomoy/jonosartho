<template>
  <div class="relative" @mouseenter="open = true" @mouseleave="open = false">
    <button class="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-green-50">
      প্রতিক্রিয়া দিন
    </button>
    <div v-if="open" class="absolute left-0 top-full z-20 mt-2 flex gap-2 rounded-full border border-gray-100 bg-white p-2 shadow-soft">
      <button
        v-for="item in reactions"
        :key="item.type"
        class="rounded-full px-3 py-1 text-xs hover:bg-green-50"
        @click="$emit('react', item.type)"
      >
        {{ item.emoji }} {{ item.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ReactionType } from '../../types'

const open = ref(false)

const reactions: Array<{ type: ReactionType; label: string; emoji: string }> = [
  { type: 'support', label: 'সমর্থন', emoji: '👍' },
  { type: 'anger', label: 'ক্ষোভ', emoji: '😡' },
  { type: 'sad', label: 'দুঃখজনক', emoji: '😢' },
  { type: 'fear', label: 'ভয়ংকর', emoji: '😨' },
  { type: 'solidarity', label: 'সংহতি', emoji: '❤️' },
]

defineEmits<{
  (e: 'react', value: ReactionType): void
}>()
</script>
