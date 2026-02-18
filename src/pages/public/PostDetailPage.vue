<template>
  <div v-if="post" class="space-y-6">
    <AppCard>
      <div class="flex flex-wrap items-center gap-2">
        <AppCategoryBadge :name="category?.name || 'অন্যান্য'" :category-color="category?.color || ''" />
        <AppLocationTag :label="seatLabel" />
        <AppBadge v-if="party" :custom-class="party.color">{{ party.name }}</AppBadge>
        <AppBadge v-if="post.isVerified" variant="success">যাচাইকৃত</AppBadge>
      </div>

      <h1 class="mt-4 text-3xl font-bold text-gray-900">{{ post.title }}</h1>
      <p class="mt-2 text-sm text-gray-500">
        {{ post.anonymous ? 'অজ্ঞাতনামা' : post.authorName }} • {{ formatDate(post.createdAt) }}
      </p>

      <img
        v-if="post.image"
        :src="post.image"
        :alt="post.title"
        class="mt-5 h-80 w-full rounded-3xl object-cover"
      />

      <p class="mt-5 whitespace-pre-line text-gray-700">{{ post.description }}</p>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <AppVoteButton :count="post.votes" :active="postsStore.votedPostIds.includes(post.id)" @click="postsStore.upvotePost(post.id)" />
        <AppReactionPicker @react="(reaction) => post && postsStore.reactToPost(post.id, reaction)" />
      </div>

      <div class="mt-4 grid grid-cols-2 gap-2 md:grid-cols-5">
        <div v-for="item in reactionRows" :key="item.label" class="rounded-2xl bg-gray-50 px-3 py-2 text-sm">
          <p class="text-gray-500">{{ item.label }}</p>
          <p class="font-semibold text-gray-800">{{ item.value }}</p>
        </div>
      </div>
    </AppCard>

    <AppCard>
      <h2 class="text-lg font-semibold text-gray-900">সূত্র</h2>
      <ul v-if="post.sources.length" class="mt-3 space-y-2 text-sm">
        <li v-for="source in post.sources" :key="source.id">
          <a class="text-green-700 hover:underline" :href="source.url" target="_blank" rel="noreferrer">
            {{ source.url }}
          </a>
        </li>
      </ul>
      <p v-else class="mt-2 text-sm text-gray-500">এখনো কোনো সূত্র যোগ করা হয়নি।</p>
    </AppCard>

    <AppCard>
      <h2 class="text-lg font-semibold text-gray-900">মন্তব্য ({{ post.commentsCount }})</h2>

      <div class="mt-4 space-y-3 rounded-2xl bg-gray-50 p-4">
        <AppInput
          v-if="!auth.isLoggedIn"
          v-model="guestName"
          label="আপনার নাম"
          placeholder="অতিথি নাম লিখুন"
        />
        <AppTextarea v-model="newComment" label="আপনার মন্তব্য" placeholder="এখানে মন্তব্য লিখুন" :rows="3" />
        <div class="flex justify-end">
          <AppButton size="sm" @click="addComment">মন্তব্য প্রকাশ করুন</AppButton>
        </div>
      </div>

      <div class="mt-6 space-y-4">
        <div v-for="comment in topLevelComments" :key="comment.id" class="rounded-2xl border border-gray-100 p-4">
          <div class="flex items-center justify-between text-sm">
            <p class="font-semibold text-gray-800">{{ comment.author }}</p>
            <p class="text-gray-500">{{ formatDate(comment.createdAt) }}</p>
          </div>
          <p class="mt-2 text-sm text-gray-700">{{ comment.content }}</p>

          <div class="mt-3 flex items-center gap-2">
            <button class="text-xs text-green-700 hover:underline" @click="replyTargetId = comment.id">উত্তর দিন</button>
          </div>

          <div v-if="replyTargetId === comment.id" class="mt-3 space-y-2 rounded-xl bg-gray-50 p-3">
            <AppTextarea v-model="replyText" placeholder="উত্তর লিখুন" :rows="2" />
            <div class="flex justify-end gap-2">
              <AppButton size="sm" variant="ghost" @click="cancelReply">বাতিল</AppButton>
              <AppButton size="sm" @click="addReply(comment.id)">উত্তর যোগ করুন</AppButton>
            </div>
          </div>

          <div v-if="repliesFor(comment.id).length" class="mt-4 space-y-2 border-l border-gray-200 pl-4">
            <div v-for="reply in repliesFor(comment.id)" :key="reply.id" class="rounded-xl bg-gray-50 p-3">
              <div class="flex items-center justify-between text-xs">
                <p class="font-semibold text-gray-700">{{ reply.author }}</p>
                <p class="text-gray-500">{{ formatDate(reply.createdAt) }}</p>
              </div>
              <p class="mt-1 text-sm text-gray-700">{{ reply.content }}</p>
            </div>
          </div>
        </div>
      </div>
    </AppCard>

    <AppCard>
      <h2 class="text-lg font-semibold text-gray-900">সম্পর্কিত পোস্ট</h2>
      <div class="mt-4 grid gap-3 md:grid-cols-3">
        <RouterLink
          v-for="related in relatedPosts"
          :key="related.id"
          :to="`/post/${related.id}`"
          class="rounded-2xl border border-gray-100 p-4 hover:bg-gray-50"
        >
          <p class="font-semibold text-gray-800">{{ related.title }}</p>
          <p class="mt-1 line-clamp-2 text-sm text-gray-500">{{ related.shortDescription }}</p>
        </RouterLink>
      </div>
    </AppCard>
  </div>

  <AppCard v-else>
    <p class="text-center text-gray-500">পোস্টটি পাওয়া যায়নি।</p>
  </AppCard>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppCategoryBadge from '../../components/ui/AppCategoryBadge.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppLocationTag from '../../components/ui/AppLocationTag.vue'
import AppReactionPicker from '../../components/ui/AppReactionPicker.vue'
import AppTextarea from '../../components/ui/AppTextarea.vue'
import AppVoteButton from '../../components/ui/AppVoteButton.vue'
import { reactionLabels } from '../../data/mockData'
import { useAuthStore } from '../../store/auth'
import { useCategoriesStore } from '../../store/categories'
import { usePostsStore } from '../../store/posts'

const route = useRoute()
const auth = useAuthStore()
const categoriesStore = useCategoriesStore()
const postsStore = usePostsStore()

const postId = computed(() => String(route.params.id || ''))
const post = computed(() => postsStore.getPostById(postId.value))

const category = computed(() => categoriesStore.categories.find((item) => item.id === post.value?.categoryId))
const party = computed(() => categoriesStore.parties.find((item) => item.id === post.value?.partyId))
const seatLabel = computed(() => {
  const current = post.value
  if (!current) return ''
  const seat = categoriesStore.seats.find((item) => item.id === current.seatId)
  return seat ? `${seat.name}, ${current.district}` : current.district
})

const reactionRows = computed(() => {
  const current = post.value
  if (!current) return []

  return [
    { label: reactionLabels.support, value: current.reactions.support },
    { label: reactionLabels.anger, value: current.reactions.anger },
    { label: reactionLabels.sad, value: current.reactions.sad },
    { label: reactionLabels.fear, value: current.reactions.fear },
    { label: reactionLabels.solidarity, value: current.reactions.solidarity },
  ]
})

const allComments = computed(() => {
  if (!post.value) return []
  return postsStore.getCommentsByPost(post.value.id)
})

const topLevelComments = computed(() => allComments.value.filter((comment) => !comment.parentId))

const repliesFor = (commentId: string) => allComments.value.filter((comment) => comment.parentId === commentId)

const relatedPosts = computed(() => {
  if (!post.value) return []

  return postsStore.approvedPosts
    .filter((item) => item.categoryId === post.value?.categoryId && item.id !== post.value.id)
    .slice(0, 3)
})

const newComment = ref('')
const guestName = ref('')
const replyTargetId = ref('')
const replyText = ref('')

const addComment = () => {
  if (!post.value || !newComment.value.trim()) return

  const author = auth.isLoggedIn ? auth.name : guestName.value.trim()
  if (!author) return

  postsStore.addComment({
    postId: post.value.id,
    content: newComment.value,
    author,
    anonymous: !auth.isLoggedIn,
  })

  newComment.value = ''
}

const addReply = (parentId: string) => {
  if (!post.value || !replyText.value.trim()) return

  const author = auth.isLoggedIn ? auth.name : guestName.value.trim() || 'অতিথি'
  postsStore.addComment({
    postId: post.value.id,
    content: replyText.value,
    author,
    parentId,
    anonymous: !auth.isLoggedIn,
  })

  replyText.value = ''
  replyTargetId.value = ''
}

const cancelReply = () => {
  replyText.value = ''
  replyTargetId.value = ''
}

const formatDate = (value: string) =>
  new Date(value).toLocaleString('bn-BD', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
</script>
