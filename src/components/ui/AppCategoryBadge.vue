<template>
  <AppBadge :custom-class="categoryColor">{{ name }}</AppBadge>
</template>

<script setup lang="ts">
import AppBadge from './AppBadge.vue'

interface Props {
  name: string
  categoryColor: string
}

defineProps<Props>()
</script>
