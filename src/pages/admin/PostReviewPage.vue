<template>
  <div class="space-y-6">
    <AppCard>
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-xl font-semibold text-gray-900">Post Review</h1>
        <AppBadge variant="warning">Pending: {{ rows.length }}</AppBadge>
      </div>

      <AppTable :columns="columns" :rows="rows">
        <template #cell-categoryId="{ value }">
          <AppBadge :custom-class="categoryColor(value)">{{ categoryName(value) }}</AppBadge>
        </template>
        <template #cell-seatId="{ row }">
          {{ seatName(row.seatId) }}
        </template>
        <template #cell-createdAt="{ value }">
          {{ formatDate(value) }}
        </template>
        <template #cell-actions="{ row }">
          <div class="flex flex-wrap gap-2">
            <AppButton size="sm" variant="outline" @click="openView(row.id)">View</AppButton>
            <AppButton size="sm" @click="openApprove(row.id)">Approve</AppButton>
            <AppButton size="sm" variant="danger" @click="openReject(row.id)">Reject</AppButton>
          </div>
        </template>
      </AppTable>
    </AppCard>

    <AppModal :open="viewOpen" title="Post Details" @close="closeAll">
      <div v-if="selectedPost" class="space-y-3">
        <h3 class="text-lg font-semibold text-gray-900">{{ selectedPost.title }}</h3>
        <p class="text-sm text-gray-600">{{ selectedPost.description }}</p>
        <div class="flex flex-wrap gap-2 text-xs text-gray-500">
          <span>Category: {{ categoryName(selectedPost.categoryId) }}</span>
          <span>Location: {{ selectedPost.district }}</span>
          <span>Submitted by: {{ selectedPost.authorName }}</span>
        </div>
      </div>
    </AppModal>

    <AppModal :open="approveOpen" title="Approve Post" @close="closeAll">
      <div class="space-y-3">
        <p class="text-sm text-gray-600">You can add source URLs before approving.</p>
        <div v-for="(_, index) in sourceInputs" :key="index">
          <AppInput
            :model-value="sourceInputs[index] ?? ''"
            :label="`Source URL ${index + 1}`"
            placeholder="https://"
            @update:model-value="(value) => updateSource(index, value)"
          />
        </div>
        <button class="text-sm text-green-700 hover:underline" @click="sourceInputs.push('')">+ Add another source</button>
      </div>
      <template #footer>
        <AppButton variant="outline" @click="closeAll">Cancel</AppButton>
        <AppButton @click="approveSelected">Approve</AppButton>
      </template>
    </AppModal>

    <AppModal :open="rejectOpen" title="Reject Post" @close="closeAll">
      <div class="space-y-3">
        <AppTextarea v-model="rejectReason" label="Rejection Reason" placeholder="Write the reason" :rows="4" />
      </div>
      <template #footer>
        <AppButton variant="outline" @click="closeAll">Cancel</AppButton>
        <AppButton variant="danger" @click="rejectSelected">Reject</AppButton>
      </template>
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
import AppTable from '../../components/ui/AppTable.vue'
import AppTextarea from '../../components/ui/AppTextarea.vue'
import { useCategoriesStore } from '../../store/categories'
import { usePostsStore } from '../../store/posts'

const postsStore = usePostsStore()
const categoriesStore = useCategoriesStore()

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'title', label: 'Title' },
  { key: 'categoryId', label: 'Category' },
  { key: 'seatId', label: 'Location' },
  { key: 'authorName', label: 'Submitted By' },
  { key: 'createdAt', label: 'Date' },
  { key: 'actions', label: 'Actions' },
]

const rows = computed(() => postsStore.pendingPosts)

const selectedId = ref('')
const viewOpen = ref(false)
const approveOpen = ref(false)
const rejectOpen = ref(false)
const rejectReason = ref('')
const sourceInputs = ref<string[]>([''])

const selectedPost = computed(() => postsStore.getPostById(selectedId.value))

const openView = (id: string) => {
  selectedId.value = id
  viewOpen.value = true
}

const openApprove = (id: string) => {
  selectedId.value = id
  approveOpen.value = true
}

const openReject = (id: string) => {
  selectedId.value = id
  rejectOpen.value = true
}

const closeAll = () => {
  viewOpen.value = false
  approveOpen.value = false
  rejectOpen.value = false
  rejectReason.value = ''
  sourceInputs.value = ['']
}

const updateSource = (index: number, value: string) => {
  sourceInputs.value[index] = value
}

const approveSelected = () => {
  if (!selectedId.value) return

  postsStore.approvePost(
    selectedId.value,
    sourceInputs.value
      .filter((item) => item.trim())
      .map((url, index) => ({
        id: `source-${Date.now()}-${index}`,
        url,
      })),
  )

  closeAll()
}

const rejectSelected = () => {
  if (!selectedId.value || !rejectReason.value.trim()) return
  postsStore.rejectPost(selectedId.value, rejectReason.value)
  closeAll()
}

const categoryName = (id?: string) => categoriesStore.categories.find((item) => item.id === id)?.name || '-'
const categoryColor = (id?: string) => categoriesStore.categories.find((item) => item.id === id)?.color || 'bg-gray-100 text-gray-700'
const seatName = (id: number) => categoriesStore.seats.find((item) => item.id === id)?.name || '-'

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-US', {
    dateStyle: 'medium',
  })
</script>
