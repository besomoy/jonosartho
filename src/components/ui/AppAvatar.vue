<template>
  <div class="flex items-center gap-3">
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      :class="['rounded-full object-cover', sizeClass]"
    />
    <div
      v-else
      :class="['flex items-center justify-center rounded-full bg-green-100 font-semibold text-green-700', sizeClass]"
    >
      {{ initials }}
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  src?: string
  alt?: string
  name?: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  src: '',
  alt: 'avatar',
  name: '',
  size: 'md',
})

const initials = computed(() => {
  if (!props.name) return 'JS'
  return props.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
})

const sizeClass = computed(() => {
  const map = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-base',
  }
  return map[props.size]
})
</script>
