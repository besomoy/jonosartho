<template>
  <div class="mx-auto max-w-5xl space-y-6">
    <AppCard>
      <div class="flex flex-wrap items-center gap-2">
        <span
          v-for="index in 4"
          :key="index"
          class="rounded-full px-4 py-2 text-sm"
          :class="step >= index ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'"
        >
          ধাপ {{ index }}
        </span>
      </div>
    </AppCard>

    <AppCard v-if="step === 1" class="space-y-4">
      <h2 class="text-xl font-semibold">ধাপ ১: প্রাথমিক তথ্য</h2>
      <AppInput v-model="draft.title" label="শিরোনাম" placeholder="অভিযোগের শিরোনাম লিখুন" />
      <AppTextarea v-model="draft.description" label="বিস্তারিত বিবরণ" placeholder="বিস্তারিত লিখুন" :rows="8" />
      <AppSelect v-model="draft.categoryId" label="ক্যাটাগরি" :options="categoryOptions" />
      <AppFileUpload v-model="draft.image" />
    </AppCard>

    <AppCard v-else-if="step === 2" class="space-y-4">
      <h2 class="text-xl font-semibold">ধাপ ২: স্থান ও দল</h2>
      <div class="grid gap-4 md:grid-cols-3">
        <AppSelect v-model="draft.division" label="বিভাগ" :options="divisionOptions" />
        <AppSelect v-model="draft.district" label="জেলা" :options="districtOptions" />
        <AppSelect v-model="seatValue" label="সংসদীয় আসন" :options="seatOptions" />
      </div>
      <AppInput v-model="draft.exactLocation" label="নির্দিষ্ট স্থান (ঐচ্ছিক)" placeholder="এলাকার নাম" />
      <AppSelect v-model="draft.partyId" label="রাজনৈতিক দল (ঐচ্ছিক)" :options="partyOptions" />
      <AppInput v-model="draft.involvedName" label="সম্পৃক্ত ব্যক্তি/প্রতিষ্ঠান (ঐচ্ছিক)" placeholder="নাম লিখুন" />
    </AppCard>

    <AppCard v-else-if="step === 3" class="space-y-4">
      <h2 class="text-xl font-semibold">ধাপ ৩: পরিচয়</h2>
      <label class="flex items-center justify-between rounded-2xl border border-gray-200 px-4 py-3">
        <span class="font-medium">আমার নাম প্রকাশ করুন</span>
        <input v-model="draft.publishName" type="checkbox" class="h-5 w-5 rounded border-gray-300 text-green-600" />
      </label>

      <div v-if="auth.isLoggedIn" class="rounded-2xl bg-gray-50 p-4 text-sm text-gray-600">
        বর্তমান লগইন ব্যবহারকারী: <span class="font-semibold text-gray-800">{{ auth.name }}</span>
      </div>

      <div v-else class="grid gap-4 md:grid-cols-2">
        <AppInput v-model="draft.guestName" label="আপনার নাম" placeholder="অতিথি নাম" />
        <AppInput v-model="draft.guestContact" label="ফোন/ইমেইল (ঐচ্ছিক)" placeholder="যোগাযোগ" />
      </div>
    </AppCard>

    <AppCard v-else-if="step === 4" class="space-y-4">
      <h2 class="text-xl font-semibold">রিভিউ</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <div class="rounded-2xl bg-gray-50 p-4">
          <p class="text-xs text-gray-500">শিরোনাম</p>
          <p class="mt-1 font-medium text-gray-800">{{ draft.title }}</p>
        </div>
        <div class="rounded-2xl bg-gray-50 p-4">
          <p class="text-xs text-gray-500">ক্যাটাগরি</p>
          <p class="mt-1 font-medium text-gray-800">{{ categoryName }}</p>
        </div>
        <div class="rounded-2xl bg-gray-50 p-4">
          <p class="text-xs text-gray-500">বিভাগ/জেলা</p>
          <p class="mt-1 font-medium text-gray-800">{{ draft.division }} / {{ draft.district }}</p>
        </div>
        <div class="rounded-2xl bg-gray-50 p-4">
          <p class="text-xs text-gray-500">আসন</p>
          <p class="mt-1 font-medium text-gray-800">{{ seatName }}</p>
        </div>
      </div>
      <div class="rounded-2xl bg-gray-50 p-4">
        <p class="text-xs text-gray-500">বিবরণ</p>
        <p class="mt-2 whitespace-pre-line text-gray-700">{{ draft.description }}</p>
      </div>
      <AppButton block @click="submitReport">Confirm & Submit</AppButton>
    </AppCard>

    <AppCard v-else class="text-center">
      <h2 class="text-2xl font-bold text-green-700">আপনার অভিযোগ জমা হয়েছে। প্রশাসক যাচাই করার পর প্রকাশিত হবে।</h2>
      <p class="mt-4 text-sm text-gray-600">Submission ID: <span class="font-semibold">{{ submissionId }}</span></p>
      <div class="mt-6 flex justify-center gap-3">
        <RouterLink to="/">
          <AppButton variant="outline">হোমে ফিরে যান</AppButton>
        </RouterLink>
        <button class="rounded-2xl bg-green-600 px-4 py-2 text-sm text-white" @click="resetForm">নতুন অভিযোগ</button>
      </div>
    </AppCard>

    <div v-if="step < 5" class="flex items-center justify-between">
      <AppButton variant="ghost" :disabled="step === 1" @click="step -= 1">পূর্ববর্তী</AppButton>
      <AppButton v-if="step < 4" @click="nextStep">পরবর্তী</AppButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppFileUpload from '../../components/ui/AppFileUpload.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppTextarea from '../../components/ui/AppTextarea.vue'
import type { SubmissionDraft } from '../../types'
import { useAuthStore } from '../../store/auth'
import { useCategoriesStore } from '../../store/categories'
import { usePostsStore } from '../../store/posts'

const auth = useAuthStore()
const categoriesStore = useCategoriesStore()
const postsStore = usePostsStore()

const step = ref(1)
const submissionId = ref('')

const defaultDraft = (): SubmissionDraft => ({
  title: '',
  description: '',
  categoryId: '',
  image: '',
  division: '',
  district: '',
  seatId: undefined,
  exactLocation: '',
  partyId: '',
  involvedName: '',
  publishName: true,
  guestName: '',
  guestContact: '',
})

const draft = reactive<SubmissionDraft>(defaultDraft())

const seatValue = ref('')

watch(seatValue, (value) => {
  draft.seatId = value ? Number(value) : undefined
})

watch(
  () => draft.division,
  () => {
    draft.district = ''
    draft.seatId = undefined
    seatValue.value = ''
  },
)

watch(
  () => draft.district,
  () => {
    draft.seatId = undefined
    seatValue.value = ''
  },
)

const categoryOptions = computed(() => categoriesStore.categories.map((item) => ({ label: item.name, value: item.id })))
const divisionOptions = computed(() => categoriesStore.divisions.map((item) => ({ label: item, value: item })))
const districtOptions = computed(() =>
  categoriesStore.getDistrictsByDivision(draft.division).map((item) => ({ label: item, value: item })),
)
const seatOptions = computed(() =>
  categoriesStore
    .getSeatsByDistrict(draft.district)
    .slice(0, 120)
    .map((seat) => ({ label: seat.name, value: String(seat.id) })),
)
const partyOptions = computed(() => categoriesStore.parties.map((party) => ({ label: party.name, value: party.id })))

const categoryName = computed(() => categoriesStore.categories.find((item) => item.id === draft.categoryId)?.name || '-')
const seatName = computed(() => categoriesStore.seats.find((item) => item.id === draft.seatId)?.name || '-')

const nextStep = () => {
  if (step.value === 1 && (!draft.title || !draft.description || !draft.categoryId)) return
  if (step.value === 2 && (!draft.division || !draft.district || !draft.seatId)) return
  if (step.value === 3 && !auth.isLoggedIn && !draft.guestName) return

  step.value += 1
}

const submitReport = () => {
  const author = auth.isLoggedIn ? auth.name : draft.guestName || 'অতিথি'
  const id = postsStore.submitPost(draft, author)
  submissionId.value = id
  step.value = 5
}

const resetForm = () => {
  Object.assign(draft, defaultDraft())
  step.value = 1
  seatValue.value = ''
  submissionId.value = ''
}
</script>
