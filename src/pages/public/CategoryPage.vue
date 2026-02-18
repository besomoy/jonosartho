<template>
  <div v-if="category" class="space-y-6">
    <section class="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p class="text-sm text-gray-500">Category</p>
          <h1 class="mt-1 text-3xl font-bold text-gray-900">{{ category.name }}</h1>
          <p class="mt-2 text-gray-600">{{ category.description }}</p>
        </div>
        <AppBadge :custom-class="category.color">{{ category.name }}</AppBadge>
      </div>

      <div class="mt-6 grid gap-3 md:grid-cols-3">
        <AppStatCard title="Total Reports" :value="posts.length" />
        <AppStatCard title="Verified" :value="verifiedCount" />
        <AppStatCard title="Top Location" :value="topLocation" />
      </div>
    </section>

    <section class="space-y-4">
      <AppCard v-for="post in posts" :key="post.id">
        <RouterLink :to="`/post/${post.id}`" class="block">
          <h2 class="text-xl font-bold text-gray-900">{{ post.title }}</h2>
          <p class="mt-2 text-sm text-gray-600">{{ post.shortDescription }}</p>
        </RouterLink>

        <div class="mt-4 flex flex-wrap items-center gap-2">
          <AppLocationTag :label="`${seatName(post.seatId)}, ${post.district}`" />
          <AppBadge v-if="post.isVerified" variant="success">Verified</AppBadge>
          <AppBadge variant="info">{{ post.votes }} votes</AppBadge>
        </div>
      </AppCard>
    </section>
  </div>

  <AppCard v-else>
    <p class="text-center text-gray-500">Category not found.</p>
  </AppCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppLocationTag from '../../components/ui/AppLocationTag.vue'
import AppStatCard from '../../components/ui/AppStatCard.vue'
import { useCategoriesStore } from '../../store/categories'
import { usePostsStore } from '../../store/posts'

const route = useRoute()
const categoriesStore = useCategoriesStore()
const postsStore = usePostsStore()

const category = computed(() => categoriesStore.categories.find((item) => item.slug === route.params.slug))

const posts = computed(() => {
  if (!category.value) return []
  return postsStore.approvedPosts.filter((post) => post.categoryId === category.value?.id)
})

const verifiedCount = computed(() => posts.value.filter((post) => post.isVerified).length)

const topLocation = computed(() => {
  if (!posts.value.length) return '-'

  const map = new Map<string, number>()
  posts.value.forEach((post) => {
    map.set(post.district, (map.get(post.district) || 0) + 1)
  })

  const first = [...map.entries()].sort((a, b) => b[1] - a[1])[0]
  return first?.[0] ?? '-'
})

const seatName = (id: number) => categoriesStore.seats.find((item) => item.id === id)?.name || 'Seat'
</script>
