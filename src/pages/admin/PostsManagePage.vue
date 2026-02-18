<template>
  <div class="space-y-6">
    <AppCard>
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 class="text-xl font-semibold text-gray-900">সকল পোস্ট</h1>
        <div class="flex flex-wrap items-center gap-2">
          <AppButton size="sm" @click="bulkApprove">বাল্ক অনুমোদন</AppButton>
          <AppButton size="sm" variant="danger" @click="bulkReject">বাল্ক প্রত্যাখ্যান</AppButton>
        </div>
      </div>

      <div class="mb-4 grid gap-3 md:grid-cols-[220px_1fr]">
        <AppSelect v-model="statusFilter" :options="statusOptions" label="স্ট্যাটাস ফিল্টার" />
        <AppInput v-model="searchText" label="শিরোনাম অনুসন্ধান" placeholder="পোস্ট শিরোনাম লিখুন" />
      </div>

      <AppTable :columns="columns" :rows="filteredPosts">
        <template #cell-selection="{ row }">
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-gray-300"
            :checked="selectedIds.includes(row.id)"
            @change="toggleSelection(row.id)"
          />
        </template>

        <template #cell-title="{ row }">
          <div v-if="editingId === row.id" class="space-y-2">
            <AppInput v-model="editingTitle" />
          </div>
          <span v-else class="line-clamp-1">{{ row.title }}</span>
        </template>

        <template #cell-status="{ value }">
          <AppBadge :variant="statusVariant(value)">{{ value }}</AppBadge>
        </template>

        <template #cell-createdAt="{ value }">
          {{ formatDate(value) }}
        </template>

        <template #cell-actions="{ row }">
          <div class="flex flex-wrap gap-2">
            <AppButton v-if="editingId !== row.id" size="sm" variant="outline" @click="startEdit(row.id, row.title)">
              সম্পাদনা
            </AppButton>
            <AppButton v-else size="sm" @click="saveEdit(row.id)">সংরক্ষণ</AppButton>

            <AppButton
              v-if="row.status === 'pending'"
              size="sm"
              variant="outline"
              @click="postsStore.approvePost(row.id)"
            >
              অনুমোদন
            </AppButton>
            <AppButton
              v-if="row.status !== 'rejected'"
              size="sm"
              variant="danger"
              @click="postsStore.rejectPost(row.id, 'ম্যানুয়াল প্রত্যাখ্যান')"
            >
              প্রত্যাখ্যান
            </AppButton>
            <AppButton size="sm" variant="ghost" @click="openSourceModal(row.id)">সূত্র</AppButton>
          </div>
        </template>
      </AppTable>
    </AppCard>

    <AppModal :open="sourceOpen" title="সূত্র ব্যবস্থাপনা" @close="closeSourceModal">
      <div v-if="currentPost" class="space-y-4">
        <p class="text-sm font-medium text-gray-800">{{ currentPost.title }}</p>
        <div class="space-y-2">
          <div
            v-for="source in currentPost.sources"
            :key="source.id"
            class="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2 text-sm"
          >
            <a :href="source.url" target="_blank" class="line-clamp-1 text-green-700 hover:underline">{{ source.url }}</a>
            <button class="text-red-600" @click="postsStore.removeSource(currentPost.id, source.id)">মুছুন</button>
          </div>
        </div>

        <div class="flex gap-2">
          <AppInput v-model="newSourceUrl" placeholder="https://" />
          <AppButton size="sm" @click="addSource">যোগ করুন</AppButton>
        </div>
      </div>
    </AppModal>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppModal from '../../components/ui/AppModal.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppTable from '../../components/ui/AppTable.vue'
import { usePostsStore } from '../../store/posts'

const postsStore = usePostsStore()

const statusFilter = ref('all')
const searchText = ref('')
const selectedIds = ref<string[]>([])

const editingId = ref('')
const editingTitle = ref('')

const sourceOpen = ref(false)
const sourcePostId = ref('')
const newSourceUrl = ref('')

const columns = [
  { key: 'selection', label: '' },
  { key: 'title', label: 'শিরোনাম' },
  { key: 'status', label: 'স্ট্যাটাস' },
  { key: 'votes', label: 'ভোট' },
  { key: 'createdAt', label: 'তারিখ' },
  { key: 'actions', label: 'অ্যাকশন' },
]

const statusOptions = [
  { label: 'সব', value: 'all' },
  { label: 'পেন্ডিং', value: 'pending' },
  { label: 'অনুমোদিত', value: 'approved' },
  { label: 'প্রত্যাখ্যাত', value: 'rejected' },
]

const filteredPosts = computed(() => {
  const keyword = searchText.value.trim().toLowerCase()

  return postsStore.posts.filter((post) => {
    const statusHit = statusFilter.value === 'all' ? true : post.status === statusFilter.value
    const searchHit = keyword ? post.title.toLowerCase().includes(keyword) : true

    return statusHit && searchHit
  })
})

const currentPost = computed(() => postsStore.getPostById(sourcePostId.value))

const toggleSelection = (id: string) => {
  if (selectedIds.value.includes(id)) {
    selectedIds.value = selectedIds.value.filter((item) => item !== id)
  } else {
    selectedIds.value.push(id)
  }
}

const bulkApprove = () => {
  if (!selectedIds.value.length) return
  postsStore.bulkReview(selectedIds.value, 'approve')
  selectedIds.value = []
}

const bulkReject = () => {
  if (!selectedIds.value.length) return
  postsStore.bulkReview(selectedIds.value, 'reject')
  selectedIds.value = []
}

const startEdit = (id: string, currentTitle: string) => {
  editingId.value = id
  editingTitle.value = currentTitle
}

const saveEdit = (id: string) => {
  if (!editingTitle.value.trim()) return
  postsStore.updatePost(id, { title: editingTitle.value.trim() })
  editingId.value = ''
  editingTitle.value = ''
}

const openSourceModal = (id: string) => {
  sourcePostId.value = id
  sourceOpen.value = true
}

const closeSourceModal = () => {
  sourceOpen.value = false
  sourcePostId.value = ''
  newSourceUrl.value = ''
}

const addSource = () => {
  if (!sourcePostId.value || !newSourceUrl.value.trim()) return
  postsStore.addSource(sourcePostId.value, newSourceUrl.value.trim())
  newSourceUrl.value = ''
}

const statusVariant = (status: string) => {
  if (status === 'approved') return 'success'
  if (status === 'pending') return 'warning'
  return 'danger'
}

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('bn-BD', {
    dateStyle: 'medium',
  })
</script>
