<template>
  <AppCard>
    <h1 class="mb-4 text-xl font-semibold text-gray-900">ব্যবহারকারী</h1>

    <AppTable :columns="columns" :rows="rows">
      <template #cell-name="{ row }">
        <div class="flex items-center gap-2">
          <AppAvatar :src="row.avatar" :name="row.name" size="sm" />
          <span>{{ row.name }}</span>
        </div>
      </template>
      <template #cell-joinDate="{ value }">
        {{ formatDate(value) }}
      </template>
      <template #cell-status="{ value }">
        <AppBadge :variant="value === 'active' ? 'success' : 'danger'">{{ value }}</AppBadge>
      </template>
    </AppTable>
  </AppCard>
</template>

<script setup lang="ts">
import AppAvatar from '../../components/ui/AppAvatar.vue'
import AppBadge from '../../components/ui/AppBadge.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppTable from '../../components/ui/AppTable.vue'
import { mockUsers } from '../../data/mockData'

const columns = [
  { key: 'name', label: 'নাম' },
  { key: 'email', label: 'ইমেইল' },
  { key: 'joinDate', label: 'যোগদানের তারিখ' },
  { key: 'totalPosts', label: 'মোট পোস্ট' },
  { key: 'status', label: 'স্ট্যাটাস' },
  { key: 'role', label: 'রোল' },
]

const rows = mockUsers

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('bn-BD', {
    dateStyle: 'medium',
  })
</script>
