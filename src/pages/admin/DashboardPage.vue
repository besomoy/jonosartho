<template>
  <div class="space-y-6">
    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <AppStatCard
        v-for="item in adminStore.stats"
        :key="item.label"
        :title="item.label"
        :value="item.value"
        :subtitle="item.trend"
      />
    </section>

    <section class="grid gap-6 xl:grid-cols-2">
      <AppCard>
        <h2 class="text-lg font-semibold text-gray-900">গত ৭ দিনের অভিযোগ প্রবণতা</h2>
        <div class="mt-5 flex items-end gap-2">
          <div
            v-for="(value, index) in adminStore.submissionTrend"
            :key="index"
            class="flex-1 rounded-t-2xl bg-green-500/80"
            :style="{ height: `${value * 3}px` }"
          >
            <p class="-mt-6 text-center text-xs font-semibold text-gray-600">{{ value }}</p>
          </div>
        </div>
      </AppCard>

      <AppCard>
        <h2 class="text-lg font-semibold text-gray-900">ক্যাটাগরি বিশ্লেষণ</h2>
        <div class="mt-4 space-y-3">
          <div v-for="item in categoryBreakdown" :key="item.name">
            <div class="mb-1 flex items-center justify-between text-sm">
              <span>{{ item.name }}</span>
              <span>{{ item.count }}</span>
            </div>
            <div class="h-2 rounded-full bg-gray-100">
              <div class="h-2 rounded-full bg-green-600" :style="{ width: `${item.percent}%` }"></div>
            </div>
          </div>
        </div>
      </AppCard>
    </section>

    <section class="grid gap-6 xl:grid-cols-2">
      <AppCard>
        <h2 class="mb-4 text-lg font-semibold text-gray-900">সাম্প্রতিক পেন্ডিং পোস্ট</h2>
        <AppTable :columns="pendingColumns" :rows="pendingRows">
          <template #cell-createdAt="{ value }">
            <span>{{ formatDate(value) }}</span>
          </template>
        </AppTable>
      </AppCard>

      <AppCard>
        <h2 class="text-lg font-semibold text-gray-900">সর্বাধিক ভোটপ্রাপ্ত ৫ পোস্ট</h2>
        <ol class="mt-4 space-y-3">
          <li v-for="(post, index) in adminStore.topVoted" :key="post.id" class="rounded-2xl bg-gray-50 p-3">
            <p class="text-sm font-semibold text-gray-800">{{ index + 1 }}. {{ post.title }}</p>
            <p class="mt-1 text-xs text-gray-500">ভোট: {{ post.votes }}</p>
          </li>
        </ol>
      </AppCard>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppStatCard from '../../components/ui/AppStatCard.vue'
import AppTable from '../../components/ui/AppTable.vue'
import { useAdminStore } from '../../store/admin'
import { useCategoriesStore } from '../../store/categories'
import { usePostsStore } from '../../store/posts'

const adminStore = useAdminStore()
const categoriesStore = useCategoriesStore()
const postsStore = usePostsStore()

const pendingColumns = [
  { key: 'id', label: 'আইডি' },
  { key: 'title', label: 'শিরোনাম' },
  { key: 'district', label: 'স্থান' },
  { key: 'authorName', label: 'দাখিলকারী' },
  { key: 'createdAt', label: 'তারিখ' },
]

const pendingRows = computed(() => adminStore.pendingTable.slice(0, 6))

const categoryBreakdown = computed(() => {
  const total = postsStore.posts.length || 1

  return categoriesStore.categories
    .map((category) => {
      const count = postsStore.posts.filter((post) => post.categoryId === category.id).length
      return {
        name: category.name,
        count,
        percent: Math.round((count / total) * 100),
      }
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
})

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('bn-BD', {
    dateStyle: 'medium',
  })
</script>
