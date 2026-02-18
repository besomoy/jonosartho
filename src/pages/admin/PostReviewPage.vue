<template>
  <div class="space-y-6">
    <AppCard>
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-xl font-semibold text-gray-900">পোস্ট পর্যালোচনা</h1>
        <AppBadge variant="warning">পেন্ডিং: {{ rows.length }}</AppBadge>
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
            <AppButton size="sm" variant="outline" @click="openView(row.id)">দেখুন</AppButton>
            <AppButton size="sm" @click="openApprove(row.id)">অনুমোদন</AppButton>
            <AppButton size="sm" variant="danger" @click="openReject(row.id)">প্রত্যাখ্যান</AppButton>
          </div>
        </template>
      </AppTable>
    </AppCard>

    <AppModal :open="viewOpen" title="পোস্ট বিস্তারিত" @close="closeAll">
      <div v-if="selectedPost" class="space-y-3">
        <h3 class="text-lg font-semibold text-gray-900">{{ selectedPost.title }}</h3>
        <p class="text-sm text-gray-600">{{ selectedPost.description }}</p>
        <div class="flex flex-wrap gap-2 text-xs text-gray-500">
          <span>ক্যাটাগরি: {{ categoryName(selectedPost.categoryId) }}</span>
          <span>স্থান: {{ selectedPost.district }}</span>
          <span>জমাদানকারী: {{ selectedPost.authorName }}</span>
        </div>
      </div>
    </AppModal>

    <AppModal :open="approveOpen" title="পোস্ট অনুমোদন" @close="closeAll">
      <div class="space-y-3">
        <p class="text-sm text-gray-600">অনুমোদনের সাথে সূত্র লিংক যোগ করতে পারেন।</p>
        <div v-for="(_, index) in sourceInputs" :key="index">
          <AppInput
            :model-value="sourceInputs[index] ?? ''"
            :label="`সূত্র URL ${index + 1}`"
            placeholder="https://"
            @update:model-value="(value) => updateSource(index, value)"
          />
        </div>
        <button class="text-sm text-green-700 hover:underline" @click="sourceInputs.push('')">+ আরও যোগ করুন</button>
      </div>
      <template #footer>
        <AppButton variant="outline" @click="closeAll">বাতিল</AppButton>
        <AppButton @click="approveSelected">অনুমোদন</AppButton>
      </template>
    </AppModal>

    <AppModal :open="rejectOpen" title="পোস্ট প্রত্যাখ্যান" @close="closeAll">
      <div class="space-y-3">
        <AppTextarea v-model="rejectReason" label="প্রত্যাখ্যানের কারণ" placeholder="কারণ লিখুন" :rows="4" />
      </div>
      <template #footer>
        <AppButton variant="outline" @click="closeAll">বাতিল</AppButton>
        <AppButton variant="danger" @click="rejectSelected">প্রত্যাখ্যান</AppButton>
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
  { key: 'title', label: 'শিরোনাম' },
  { key: 'categoryId', label: 'ক্যাটাগরি' },
  { key: 'seatId', label: 'লোকেশন' },
  { key: 'authorName', label: 'জমাদানকারী' },
  { key: 'createdAt', label: 'তারিখ' },
  { key: 'actions', label: 'অ্যাকশন' },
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
  new Date(value).toLocaleDateString('bn-BD', {
    dateStyle: 'medium',
  })
</script>
