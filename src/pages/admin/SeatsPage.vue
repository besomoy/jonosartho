<template>
  <div class="space-y-6">
    <AppCard>
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-xl font-semibold text-gray-900">সংসদীয় আসন</h1>
        <AppButton @click="openCreate">নতুন আসন</AppButton>
      </div>

      <div class="mb-4 grid gap-3 md:grid-cols-[220px_1fr]">
        <AppSelect v-model="divisionFilter" label="বিভাগ ফিল্টার" :options="divisionOptions" />
        <AppInput v-model="searchText" label="অনুসন্ধান" placeholder="আসনের নাম লিখুন" />
      </div>

      <AppTable :columns="columns" :rows="paginatedRows">
        <template #cell-actions="{ row }">
          <div class="flex gap-2">
            <AppButton size="sm" variant="outline" @click="openEdit(row.id)">Edit</AppButton>
            <AppButton size="sm" variant="danger" @click="categoriesStore.removeSeat(row.id)">Delete</AppButton>
          </div>
        </template>
      </AppTable>

      <div class="mt-4">
        <AppPagination v-model:current-page="page" :total-pages="totalPages" />
      </div>
    </AppCard>

    <AppModal :open="modalOpen" :title="editingId ? 'আসন সম্পাদনা' : 'নতুন আসন'" @close="closeModal">
      <div class="grid gap-3 md:grid-cols-2">
        <AppInput v-model="formSeatNumber" label="Seat Number" type="number" />
        <AppInput v-model="form.name" label="আসনের নাম" />
        <AppSelect v-model="form.division" label="বিভাগ" :options="divisionOptions.slice(1)" />
        <AppInput v-model="form.district" label="জেলা" />
      </div>
      <template #footer>
        <AppButton variant="outline" @click="closeModal">বাতিল</AppButton>
        <AppButton @click="save">সংরক্ষণ</AppButton>
      </template>
    </AppModal>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppModal from '../../components/ui/AppModal.vue'
import AppPagination from '../../components/ui/AppPagination.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppTable from '../../components/ui/AppTable.vue'
import { useCategoriesStore } from '../../store/categories'

const categoriesStore = useCategoriesStore()

const columns = [
  { key: 'seatNumber', label: 'Seat #' },
  { key: 'name', label: 'নাম' },
  { key: 'division', label: 'বিভাগ' },
  { key: 'district', label: 'জেলা' },
  { key: 'actions', label: 'Actions' },
]

const page = ref(1)
const pageSize = 20

const divisionFilter = ref('all')
const searchText = ref('')

const filteredRows = computed(() => {
  const keyword = searchText.value.trim().toLowerCase()

  return categoriesStore.seats.filter((seat) => {
    const divisionHit = divisionFilter.value === 'all' ? true : seat.division === divisionFilter.value
    const searchHit = keyword ? seat.name.toLowerCase().includes(keyword) || seat.district.toLowerCase().includes(keyword) : true

    return divisionHit && searchHit
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredRows.value.length / pageSize)))

const paginatedRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredRows.value.slice(start, start + pageSize)
})

const divisionOptions = computed(() => [
  { label: 'সব', value: 'all' },
  ...categoriesStore.divisions.map((item) => ({ label: item, value: item })),
])

const modalOpen = ref(false)
const editingId = ref<number | null>(null)

const initialForm = () => ({
  seatNumber: '',
  name: '',
  division: '',
  district: '',
})

const form = reactive(initialForm())

const formSeatNumber = computed({
  get: () => form.seatNumber,
  set: (value: string) => {
    form.seatNumber = value
  },
})

const openCreate = () => {
  editingId.value = null
  Object.assign(form, initialForm())
  modalOpen.value = true
}

const openEdit = (id: number) => {
  const target = categoriesStore.seats.find((item) => item.id === id)
  if (!target) return

  editingId.value = id
  Object.assign(form, {
    seatNumber: String(target.seatNumber),
    name: target.name,
    division: target.division,
    district: target.district,
  })

  modalOpen.value = true
}

const closeModal = () => {
  modalOpen.value = false
}

const save = () => {
  if (!form.seatNumber || !form.name || !form.division || !form.district) return

  const payload = {
    seatNumber: Number(form.seatNumber),
    name: form.name,
    division: form.division,
    district: form.district,
  }

  if (editingId.value) {
    categoriesStore.updateSeat(editingId.value, payload)
  } else {
    categoriesStore.addSeat(payload)
  }

  closeModal()
}
</script>
