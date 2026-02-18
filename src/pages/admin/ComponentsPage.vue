<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold text-gray-900">কম্পোনেন্ট লাইব্রেরি</h1>

    <AppCard>
      <SectionHeader title="বাটন" section-key="buttons" :open="openSections.buttons" @toggle="toggle('buttons')" />
      <div class="mt-3 flex flex-wrap gap-2">
        <AppButton>Primary</AppButton>
        <AppButton variant="secondary">Secondary</AppButton>
        <AppButton variant="outline">Outline</AppButton>
        <AppButton variant="danger">Danger</AppButton>
        <AppButton variant="ghost">Ghost</AppButton>
        <AppButton size="sm">Small</AppButton>
        <AppButton size="lg">Large</AppButton>
      </div>
      <pre v-if="openSections.buttons" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppButton variant="outline"&gt;Button&lt;/AppButton&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="ইনপুট ফিল্ড" section-key="inputs" :open="openSections.inputs" @toggle="toggle('inputs')" />
      <div class="mt-3 grid gap-3 md:grid-cols-2">
        <AppInput v-model="demoInput" label="টেক্সট" placeholder="নাম লিখুন" />
        <AppSelect v-model="demoSelect" label="সিলেক্ট" :options="selectOptions" />
        <AppTextarea v-model="demoTextarea" label="টেক্সটএরিয়া" :rows="3" />
        <AppFileUpload v-model="demoImage" />
      </div>
      <pre v-if="openSections.inputs" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppInput v-model="value" label="নাম" /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="ব্যাজ" section-key="badges" :open="openSections.badges" @toggle="toggle('badges')" />
      <div class="mt-3 flex flex-wrap gap-2">
        <AppBadge variant="success">অনুমোদিত</AppBadge>
        <AppBadge variant="warning">পেন্ডিং</AppBadge>
        <AppBadge variant="danger">প্রত্যাখ্যাত</AppBadge>
        <AppCategoryBadge name="দুর্নীতি" category-color="bg-red-100 text-red-700" />
      </div>
      <pre v-if="openSections.badges" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppBadge variant="success"&gt;Badge&lt;/AppBadge&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="কার্ড" section-key="cards" :open="openSections.cards" @toggle="toggle('cards')" />
      <div class="mt-3 grid gap-3 md:grid-cols-3">
        <AppCard><p class="font-medium">Info Card</p><p class="text-sm text-gray-500">ছোট বিবরণ</p></AppCard>
        <AppStatCard title="মোট অভিযোগ" :value="1520" subtitle="+10%" />
        <AppCard>
          <p class="font-semibold">Post Card</p>
          <p class="mt-1 text-sm text-gray-500">সংক্ষিপ্ত পোস্ট কনটেন্ট</p>
        </AppCard>
      </div>
      <pre v-if="openSections.cards" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppStatCard title="..." :value="100" /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="মডাল" section-key="modals" :open="openSections.modals" @toggle="toggle('modals')" />
      <div class="mt-3 flex gap-2">
        <AppButton @click="modalOpen = true">Confirmation Modal</AppButton>
        <AppButton variant="outline" @click="formModalOpen = true">Form Modal</AppButton>
      </div>
      <pre v-if="openSections.modals" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppModal :open="isOpen" /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="টোস্ট" section-key="toasts" :open="openSections.toasts" @toggle="toggle('toasts')" />
      <div class="mt-3 flex gap-2">
        <AppButton size="sm" @click="showToast('success')">Success</AppButton>
        <AppButton size="sm" variant="danger" @click="showToast('error')">Error</AppButton>
        <AppButton size="sm" variant="outline" @click="showToast('warning')">Warning</AppButton>
        <AppButton size="sm" variant="secondary" @click="showToast('info')">Info</AppButton>
      </div>
      <pre v-if="openSections.toasts" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppToast :visible="visible" type="success" /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="ট্যাব" section-key="tabs" :open="openSections.tabs" @toggle="toggle('tabs')" />
      <div class="mt-3 space-y-3">
        <AppTabs v-model="activeTab" :tabs="tabOptions" />
        <p class="text-sm text-gray-500">বর্তমান ট্যাব: {{ activeTab }}</p>
      </div>
      <pre v-if="openSections.tabs" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppTabs v-model="activeTab" :tabs="tabs" /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="টেবিল + পেজিনেশন" section-key="table" :open="openSections.table" @toggle="toggle('table')" />
      <div class="mt-3 space-y-3">
        <AppTable :columns="tableColumns" :rows="tableRows" />
        <AppPagination v-model:current-page="page" :total-pages="6" />
      </div>
      <pre v-if="openSections.table" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppTable :columns="..." :rows="..." /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="অ্যাভাটার" section-key="avatars" :open="openSections.avatars" @toggle="toggle('avatars')" />
      <div class="mt-3 flex items-center gap-3">
        <AppAvatar name="তাসনিম আরা" size="sm" />
        <AppAvatar name="সুপার অ্যাডমিন" size="md" />
        <AppAvatar name="জনস্বার্থ" size="lg" />
      </div>
      <pre v-if="openSections.avatars" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppAvatar name="..." /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="রিঅ্যাকশন" section-key="reactions" :open="openSections.reactions" @toggle="toggle('reactions')" />
      <div class="mt-3 flex items-center gap-3">
        <AppVoteButton :count="123" />
        <AppReactionPicker @react="(value) => (lastReaction = value)" />
        <p class="text-sm text-gray-500">সর্বশেষ: {{ lastReaction || 'নেই' }}</p>
      </div>
      <pre v-if="openSections.reactions" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;AppReactionPicker @react="..." /&gt;</pre>
    </AppCard>

    <AppCard>
      <SectionHeader title="ফর্ম উদাহরণ" section-key="form" :open="openSections.form" @toggle="toggle('form')" />
      <div class="mt-3 grid gap-3 md:grid-cols-2">
        <AppInput v-model="formSample.title" label="শিরোনাম" />
        <AppSelect v-model="formSample.category" label="ক্যাটাগরি" :options="selectOptions" />
        <AppTextarea v-model="formSample.description" label="বিবরণ" :rows="4" />
        <AppFileUpload v-model="formSample.image" />
      </div>
      <pre v-if="openSections.form" class="mt-3 rounded-2xl bg-gray-900 p-3 text-xs text-gray-100">&lt;SubmitReportForm /&gt; (preview)</pre>
    </AppCard>

    <AppModal :open="modalOpen" title="Confirmation Modal" @close="modalOpen = false">
      <p class="text-sm text-gray-600">আপনি কি এই অ্যাকশনটি কনফার্ম করতে চান?</p>
      <template #footer>
        <AppButton variant="outline" @click="modalOpen = false">Cancel</AppButton>
        <AppButton @click="modalOpen = false">Confirm</AppButton>
      </template>
    </AppModal>

    <AppModal :open="formModalOpen" title="Form Modal" @close="formModalOpen = false">
      <div class="space-y-3">
        <AppInput v-model="modalForm.name" label="নাম" />
        <AppTextarea v-model="modalForm.note" label="নোট" :rows="3" />
      </div>
      <template #footer>
        <AppButton variant="outline" @click="formModalOpen = false">Cancel</AppButton>
        <AppButton @click="formModalOpen = false">Save</AppButton>
      </template>
    </AppModal>

    <AppToast
      :visible="toast.visible"
      :title="toast.title"
      :message="toast.message"
      :type="toast.type"
      @close="toast.visible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import AppAvatar from '../../components/ui/AppAvatar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppCategoryBadge from '../../components/ui/AppCategoryBadge.vue'
import AppFileUpload from '../../components/ui/AppFileUpload.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppModal from '../../components/ui/AppModal.vue'
import AppPagination from '../../components/ui/AppPagination.vue'
import AppReactionPicker from '../../components/ui/AppReactionPicker.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppStatCard from '../../components/ui/AppStatCard.vue'
import AppTable from '../../components/ui/AppTable.vue'
import AppTabs from '../../components/ui/AppTabs.vue'
import AppTextarea from '../../components/ui/AppTextarea.vue'
import AppToast from '../../components/ui/AppToast.vue'
import AppVoteButton from '../../components/ui/AppVoteButton.vue'
import { defineComponent, h } from 'vue'
import type { PropType } from 'vue'

const openSections = reactive({
  buttons: false,
  inputs: false,
  badges: false,
  cards: false,
  modals: false,
  toasts: false,
  tabs: false,
  table: false,
  avatars: false,
  reactions: false,
  form: false,
})

const toggle = (key: keyof typeof openSections) => {
  openSections[key] = !openSections[key]
}

const demoInput = ref('')
const demoSelect = ref('corruption')
const demoTextarea = ref('')
const demoImage = ref('')
const selectOptions = [
  { label: 'দুর্নীতি', value: 'corruption' },
  { label: 'জালিয়াতি', value: 'fraud' },
]

const modalOpen = ref(false)
const formModalOpen = ref(false)
const modalForm = reactive({
  name: '',
  note: '',
})

const toast = reactive<{
  visible: boolean
  title: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
}>({
  visible: false,
  title: '',
  message: '',
  type: 'success',
})

const showToast = (type: 'success' | 'error' | 'warning' | 'info') => {
  const labels = {
    success: 'সফল',
    error: 'ত্রুটি',
    warning: 'সতর্কতা',
    info: 'তথ্য',
  }

  toast.visible = true
  toast.type = type
  toast.title = labels[type]
  toast.message = 'এটি একটি ডেমো টোস্ট মেসেজ'

  setTimeout(() => {
    toast.visible = false
  }, 1800)
}

const activeTab = ref('tab1')
const tabOptions = [
  { label: 'Tab 1', value: 'tab1' },
  { label: 'Tab 2', value: 'tab2' },
  { label: 'Tab 3', value: 'tab3' },
]

const tableColumns = [
  { key: 'name', label: 'নাম' },
  { key: 'status', label: 'স্ট্যাটাস' },
]

const tableRows = [
  { id: 1, name: 'রিপোর্ট ১', status: 'approved' },
  { id: 2, name: 'রিপোর্ট ২', status: 'pending' },
  { id: 3, name: 'রিপোর্ট ৩', status: 'rejected' },
]

const page = ref(1)
const lastReaction = ref('')

const formSample = reactive({
  title: '',
  category: 'corruption',
  description: '',
  image: '',
})

const SectionHeader = defineComponent({
  name: 'SectionHeader',
  props: {
    title: { type: String, required: true },
    sectionKey: { type: String as PropType<string>, required: true },
    open: { type: Boolean, required: true },
  },
  emits: ['toggle'],
  setup(props, { emit }) {
    return () =>
      h('div', { class: 'flex items-center justify-between' }, [
        h('h2', { class: 'text-lg font-semibold text-gray-900' }, props.title),
        h(
          'button',
          {
            class: 'text-sm text-green-700 hover:underline',
            onClick: () => emit('toggle', props.sectionKey),
          },
          props.open ? 'Hide code' : 'Show code',
        ),
      ])
  },
})
</script>
