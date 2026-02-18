<template>
  <div :class="['rounded-3xl border border-gray-100 bg-white p-5 shadow-sm', padded ? '' : 'p-0']">
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  padded?: boolean
}

withDefaults(defineProps<Props>(), {
  padded: true,
})
</script>
