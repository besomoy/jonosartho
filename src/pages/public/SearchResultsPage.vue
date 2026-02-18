<template>
  <div class="space-y-6">
    <AppCard>
      <AppSearchBar v-model="searchInput" placeholder="কী খুঁজতে চান?" @submit="applySearch" />
    </AppCard>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
      <aside class="space-y-4">
        <AppCard>
          <h3 class="text-sm font-semibold text-gray-800">ফিল্টার</h3>
          <div class="mt-3 space-y-3">
            <AppSelect v-model="selectedCategory" label="ক্যাটাগরি" :options="categoryOptions" />
            <AppSelect v-model="selectedDistrict" label="স্থান" :options="districtOptions" />
            <AppSelect v-model="selectedParty" label="দল" :options="partyOptions" />
            <AppInput v-model="startDate" label="শুরুর তারিখ" type="date" />
            <AppInput v-model="endDate" label="শেষ তারিখ" type="date" />
          </div>
        </AppCard>
      </aside>

      <section>
        <p class="mb-3 text-sm text-gray-500">মোট ফলাফল: {{ results.length }}</p>

        <div v-if="results.length" class="grid gap-4 sm:grid-cols-2">
          <AppCard v-for="post in results" :key="post.id" class="h-full">
            <RouterLink :to="`/post/${post.id}`" class="block">
              <h2 class="line-clamp-2 text-lg font-bold text-gray-900">{{ post.title }}</h2>
              <p class="mt-2 line-clamp-3 text-sm text-gray-600">{{ post.shortDescription }}</p>
            </RouterLink>
            <div class="mt-4 flex items-center justify-between text-xs text-gray-500">
              <span>{{ post.district }}</span>
              <span>{{ post.votes }} ভোট</span>
            </div>
          </AppCard>
        </div>

        <AppCard v-else class="text-center">
          <div class="space-y-2 py-8">
            <p class="text-5xl">🔍</p>
            <h3 class="text-xl font-semibold text-gray-800">কোনো ফলাফল পাওয়া যায়নি</h3>
            <p class="text-sm text-gray-500">ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।</p>
          </div>
        </AppCard>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppCard from '../../components/ui/AppCard.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppSearchBar from '../../components/ui/AppSearchBar.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import { useCategoriesStore } from '../../store/categories'
import { usePostsStore } from '../../store/posts'

const route = useRoute()
const router = useRouter()
const categoriesStore = useCategoriesStore()
const postsStore = usePostsStore()

const searchInput = ref((route.query.q as string) || '')
const selectedCategory = ref('')
const selectedDistrict = ref('')
const selectedParty = ref('')
const startDate = ref('')
const endDate = ref('')

watch(
  () => route.query.q,
  (value) => {
    searchInput.value = (value as string) || ''
  },
)

const applySearch = () => {
  router.push({ path: '/search', query: { q: searchInput.value } })
}

const categoryOptions = computed(() => categoriesStore.categories.map((item) => ({ label: item.name, value: item.id })))
const partyOptions = computed(() => categoriesStore.parties.map((item) => ({ label: item.name, value: item.id })))
const districtOptions = computed(() => {
  const unique = Array.from(new Set(categoriesStore.seats.map((item) => item.district)))
  return unique.map((district) => ({ label: district, value: district }))
})

const results = computed(() => {
  const query = searchInput.value.trim().toLowerCase()

  return postsStore.approvedPosts.filter((post) => {
    const searchHit = query
      ? post.title.toLowerCase().includes(query) || post.description.toLowerCase().includes(query)
      : true

    const categoryHit = selectedCategory.value ? post.categoryId === selectedCategory.value : true
    const districtHit = selectedDistrict.value ? post.district === selectedDistrict.value : true
    const partyHit = selectedParty.value ? post.partyId === selectedParty.value : true

    const created = new Date(post.createdAt).getTime()
    const startHit = startDate.value ? created >= new Date(startDate.value).getTime() : true
    const endHit = endDate.value ? created <= new Date(endDate.value).getTime() + 86400000 : true

    return searchHit && categoryHit && districtHit && partyHit && startHit && endHit
  })
})
</script>
