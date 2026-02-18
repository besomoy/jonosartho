<template>
  <div class="space-y-6">
    <AppCard>
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-xl font-semibold text-gray-900">ক্যাটাগরি ব্যবস্থাপনা</h1>
        <AppButton @click="openCreate">নতুন ক্যাটাগরি</AppButton>
      </div>

      <AppTable :columns="columns" :rows="categoriesStore.categories">
        <template #cell-color="{ row }">
          <AppBadge :custom-class="row.color">{{ row.color }}</AppBadge>
        </template>
        <template #cell-actions="{ row }">
          <div class="flex gap-2">
            <AppButton size="sm" variant="outline" @click="openEdit(row.id)">Edit</AppButton>
            <AppButton size="sm" variant="danger" @click="categoriesStore.removeCategory(row.id)">Delete</AppButton>
          </div>
        </template>
      </AppTable>
    </AppCard>

    <AppModal :open="modalOpen" :title="editingId ? 'ক্যাটাগরি সম্পাদনা' : 'নতুন ক্যাটাগরি'" @close="closeModal">
      <div class="grid gap-3">
        <AppInput v-model="form.name" label="নাম" />
        <AppInput v-model="form.slug" label="Slug" />
        <AppTextarea v-model="form.description" label="বর্ণনা" :rows="3" />
        <AppInput v-model="form.icon" label="Icon নাম" placeholder="ShieldExclamationIcon" />
        <AppInput v-model="form.color" label="Color Class" placeholder="bg-red-100 text-red-700" />
      </div>
      <template #footer>
        <AppButton variant="outline" @click="closeModal">বাতিল</AppButton>
        <AppButton @click="save">সংরক্ষণ</AppButton>
      </template>
    </AppModal>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppModal from '../../components/ui/AppModal.vue'
import AppTable from '../../components/ui/AppTable.vue'
import AppTextarea from '../../components/ui/AppTextarea.vue'
import { useCategoriesStore } from '../../store/categories'

const categoriesStore = useCategoriesStore()

const columns = [
  { key: 'name', label: 'নাম' },
  { key: 'slug', label: 'Slug' },
  { key: 'icon', label: 'Icon' },
  { key: 'color', label: 'Color' },
  { key: 'actions', label: 'Actions' },
]

const modalOpen = ref(false)
const editingId = ref('')

const initialForm = () => ({
  name: '',
  slug: '',
  description: '',
  icon: '',
  color: 'bg-gray-100 text-gray-700',
})

const form = reactive(initialForm())

const openCreate = () => {
  editingId.value = ''
  Object.assign(form, initialForm())
  modalOpen.value = true
}

const openEdit = (id: string) => {
  const target = categoriesStore.categories.find((item) => item.id === id)
  if (!target) return

  editingId.value = id
  Object.assign(form, {
    name: target.name,
    slug: target.slug,
    description: target.description,
    icon: target.icon,
    color: target.color,
  })
  modalOpen.value = true
}

const closeModal = () => {
  modalOpen.value = false
}

const save = () => {
  if (!form.name || !form.slug) return

  if (editingId.value) {
    categoriesStore.updateCategory(editingId.value, {
      name: form.name,
      slug: form.slug,
      description: form.description,
      icon: form.icon,
      color: form.color,
    })
  } else {
    categoriesStore.addCategory({
      name: form.name,
      slug: form.slug,
      description: form.description,
      icon: form.icon,
      color: form.color,
    })
  }

  closeModal()
}
</script>
