<template>
  <div class="space-y-6">
    <section class="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
      <h1 class="text-3xl font-bold text-gray-900 md:text-4xl">দুর্নীতি প্রতিরোধে আপনার কণ্ঠস্বর</h1>
      <p class="mt-3 max-w-3xl text-gray-600">
        জনস্বার্থ প্ল্যাটফর্মে আপনি নিরাপদে সামাজিক সমস্যা, দুর্নীতি ও অনিয়ম সম্পর্কে অভিযোগ জানাতে পারেন।
      </p>
      <div class="mt-6 flex flex-wrap gap-3">
        <RouterLink to="/submit">
          <AppButton size="lg">অভিযোগ দিন</AppButton>
        </RouterLink>
        <RouterLink to="/search">
          <AppButton variant="outline" size="lg">আরও জানুন</AppButton>
        </RouterLink>
      </div>
    </section>

    <section class="sticky top-16 z-30 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div class="flex-1 overflow-x-auto">
          <div class="flex min-w-max gap-2">
            <button
              class="rounded-full px-4 py-2 text-sm"
              :class="selectedCategory === '' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-green-50'"
              @click="selectedCategory = ''"
            >
              সব
            </button>
            <button
              v-for="category in categoriesStore.categories"
              :key="category.id"
              class="rounded-full px-4 py-2 text-sm"
              :class="selectedCategory === category.id ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-green-50'"
              @click="selectedCategory = category.id"
            >
              {{ category.name }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:w-[560px]">
          <AppSelect v-model="selectedSeat" :options="seatOptions" placeholder="আসন" />
          <AppSelect v-model="selectedParty" :options="partyOptions" placeholder="দল" />
          <AppSelect v-model="sortBy" :options="sortOptions" placeholder="সাজান" />
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
      <div class="space-y-4">
        <AppCard
          v-for="post in filteredPosts"
          :key="post.id"
          class="transition duration-200 hover:-translate-y-0.5 hover:shadow-soft"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <AppCategoryBadge :name="getCategory(post.categoryId)?.name || 'অন্যান্য'" :category-color="getCategory(post.categoryId)?.color || ''" />
            <AppBadge v-if="post.isVerified" variant="success">যাচাইকৃত</AppBadge>
          </div>

          <RouterLink :to="`/post/${post.id}`" class="mt-3 block">
            <h2 class="text-xl font-bold text-gray-900">{{ post.title }}</h2>
            <p class="mt-2 text-sm text-gray-600">{{ post.shortDescription }}</p>
          </RouterLink>

          <img
            v-if="post.image"
            :src="post.image"
            :alt="post.title"
            class="mt-4 h-56 w-full rounded-2xl object-cover"
          />

          <div class="mt-4 flex flex-wrap items-center gap-2">
            <AppLocationTag :label="seatLabel(post.seatId, post.district)" />
            <AppBadge v-if="post.partyId" :custom-class="getParty(post.partyId)?.color || 'bg-gray-100 text-gray-700'">
              {{ getParty(post.partyId)?.name }}
            </AppBadge>
          </div>

          <div class="mt-4 flex flex-wrap items-center gap-3">
            <AppVoteButton :count="post.votes" :active="postsStore.votedPostIds.includes(post.id)" @click="postsStore.upvotePost(post.id)" />
            <AppReactionPicker @react="(reaction) => postsStore.reactToPost(post.id, reaction)" />
            <span class="text-sm text-gray-500">{{ post.commentsCount }} মন্তব্য</span>
          </div>

          <div class="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>{{ post.anonymous ? 'অজ্ঞাতনামা' : post.authorName }}</span>
            <span>{{ formatDate(post.createdAt) }}</span>
          </div>
        </AppCard>
      </div>

      <aside class="space-y-4">
        <AppCard>
          <h3 class="text-sm font-semibold text-gray-800">শীর্ষ সমস্যা (এই সপ্তাহ)</h3>
          <ol class="mt-3 space-y-2">
            <li v-for="(post, index) in postsStore.topPosts" :key="post.id" class="flex gap-3 text-sm">
              <span class="font-semibold text-green-700">{{ index + 1 }}</span>
              <RouterLink :to="`/post/${post.id}`" class="line-clamp-1 text-gray-700 hover:text-green-700">
                {{ post.title }}
              </RouterLink>
            </li>
          </ol>
        </AppCard>

        <AppCard>
          <h3 class="text-sm font-semibold text-gray-800">ক্যাটাগরি পরিসংখ্যান</h3>
          <div class="mt-3 space-y-2">
            <div
              v-for="category in categoriesStore.categories.slice(0, 6)"
              :key="category.id"
              class="flex items-center justify-between rounded-2xl bg-gray-50 px-3 py-2 text-sm"
            >
              <span>{{ category.name }}</span>
              <span class="font-semibold text-gray-700">{{ countByCategory(category.id) }}</span>
            </div>
          </div>
        </AppCard>

        <AppCard>
          <h3 class="text-sm font-semibold text-gray-800">সক্রিয় এলাকা</h3>
          <div class="mt-3 space-y-2">
            <div
              v-for="location in activeLocations"
              :key="location.name"
              class="flex items-center justify-between rounded-2xl bg-gray-50 px-3 py-2 text-sm"
            >
              <span>{{ location.name }}</span>
              <span class="text-gray-500">{{ location.count }} পোস্ট</span>
            </div>
          </div>
        </AppCard>
      </aside>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppCategoryBadge from '../../components/ui/AppCategoryBadge.vue'
import AppLocationTag from '../../components/ui/AppLocationTag.vue'
import AppReactionPicker from '../../components/ui/AppReactionPicker.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppVoteButton from '../../components/ui/AppVoteButton.vue'
import { useCategoriesStore } from '../../store/categories'
import { usePostsStore } from '../../store/posts'

const postsStore = usePostsStore()
const categoriesStore = useCategoriesStore()

const selectedCategory = ref('')
const selectedSeat = ref('')
const selectedParty = ref('')
const sortBy = ref('latest')

const seatOptions = computed(() =>
  categoriesStore.seats.slice(0, 80).map((seat) => ({ label: seat.name, value: String(seat.id) })),
)

const partyOptions = computed(() => categoriesStore.parties.map((party) => ({ label: party.name, value: party.id })))

const sortOptions = [
  { label: 'সর্বাধিক ভোট', value: 'votes' },
  { label: 'সাম্প্রতিক', value: 'latest' },
  { label: 'সর্বাধিক আলোচনা', value: 'comments' },
]

const filteredPosts = computed(() => {
  let list = [...postsStore.approvedPosts]

  if (selectedCategory.value) {
    list = list.filter((post) => post.categoryId === selectedCategory.value)
  }

  if (selectedSeat.value) {
    list = list.filter((post) => String(post.seatId) === selectedSeat.value)
  }

  if (selectedParty.value) {
    list = list.filter((post) => post.partyId === selectedParty.value)
  }

  if (sortBy.value === 'votes') {
    list.sort((a, b) => b.votes - a.votes)
  } else if (sortBy.value === 'comments') {
    list.sort((a, b) => b.commentsCount - a.commentsCount)
  } else {
    list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  return list
})

const activeLocations = computed(() => {
  const map = new Map<string, number>()
  postsStore.approvedPosts.forEach((post) => {
    const key = post.district
    map.set(key, (map.get(key) || 0) + 1)
  })

  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
})

const getCategory = (id: string) => categoriesStore.categories.find((category) => category.id === id)

const getParty = (id: string) => categoriesStore.parties.find((party) => party.id === id)

const countByCategory = (categoryId: string) => postsStore.approvedPosts.filter((post) => post.categoryId === categoryId).length

const seatLabel = (seatId: number, district: string) => {
  const seat = categoriesStore.seats.find((item) => item.id === seatId)
  return seat ? `${seat.name}, ${district}` : district
}

const formatDate = (value: string) =>
  new Date(value).toLocaleString('bn-BD', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
</script>
