<template>
  <div class="space-y-6">
    <AppCard>
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-xl font-semibold text-gray-900">Political Parties</h1>
        <AppButton @click="openCreate">Add Party</AppButton>
      </div>

      <AppTable :columns="columns" :rows="categoriesStore.parties">
        <template #cell-color="{ row }">
          <AppBadge :custom-class="row.color">{{ row.color }}</AppBadge>
        </template>
        <template #cell-actions="{ row }">
          <div class="flex gap-2">
            <AppButton size="sm" variant="outline" @click="openEdit(row.id)">Edit</AppButton>
            <AppButton size="sm" variant="danger" @click="categoriesStore.removeParty(row.id)">Delete</AppButton>
          </div>
        </template>
      </AppTable>
    </AppCard>

    <AppModal :open="modalOpen" :title="editingId ? 'Edit Party' : 'New Party'" @close="closeModal">
      <div class="grid gap-3">
        <AppInput v-model="form.name" label="Party Name" />
        <AppInput v-model="form.color" label="Color Class" placeholder="bg-green-100 text-green-700" />
      </div>
      <template #footer>
        <AppButton variant="outline" @click="closeModal">Cancel</AppButton>
        <AppButton @click="save">Save</AppButton>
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
import { useCategoriesStore } from '../../store/categories'

const categoriesStore = useCategoriesStore()

const columns = [
  { key: 'name', label: 'Party' },
  { key: 'color', label: 'Color' },
  { key: 'actions', label: 'Actions' },
]

const modalOpen = ref(false)
const editingId = ref('')

const form = reactive({
  name: '',
  color: 'bg-gray-100 text-gray-700',
})

const openCreate = () => {
  editingId.value = ''
  form.name = ''
  form.color = 'bg-gray-100 text-gray-700'
  modalOpen.value = true
}

const openEdit = (id: string) => {
  const target = categoriesStore.parties.find((item) => item.id === id)
  if (!target) return

  editingId.value = id
  form.name = target.name
  form.color = target.color
  modalOpen.value = true
}

const closeModal = () => {
  modalOpen.value = false
}

const save = () => {
  if (!form.name) return

  if (editingId.value) {
    categoriesStore.updateParty(editingId.value, {
      name: form.name,
      color: form.color,
    })
  } else {
    categoriesStore.addParty({
      name: form.name,
      color: form.color,
    })
  }

  closeModal()
}
</script>
