<template>
  <div class="min-h-screen bg-gray-50">
    <AppNavbar @toggle-menu="mobileOpen = !mobileOpen">
      <template #center>
        <AppSearchBar v-model="searchQuery" @submit="goSearch" />
      </template>
      <template #right>
        <RouterLink v-if="!auth.isLoggedIn" to="/login">
          <AppButton variant="outline" size="sm">Login</AppButton>
        </RouterLink>
        <RouterLink to="/submit">
          <AppButton size="sm">Submit Report</AppButton>
        </RouterLink>
        <AppAvatar v-if="auth.isLoggedIn" :name="auth.name" size="sm" />
      </template>
    </AppNavbar>

    <div v-if="mobileOpen" class="border-b border-gray-100 bg-white px-4 py-3 md:hidden">
      <div class="flex flex-col gap-2">
        <RouterLink to="/" class="rounded-xl px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">Home</RouterLink>
        <RouterLink to="/submit" class="rounded-xl px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">Submit Report</RouterLink>
        <RouterLink to="/search" class="rounded-xl px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">Search</RouterLink>
      </div>
    </div>

    <main class="container py-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppAvatar from '../components/ui/AppAvatar.vue'
import AppButton from '../components/ui/AppButton.vue'
import AppNavbar from '../components/ui/AppNavbar.vue'
import AppSearchBar from '../components/ui/AppSearchBar.vue'
import { useAuthStore } from '../store/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const mobileOpen = ref(false)
const searchQuery = ref((route.query.q as string) || '')

const goSearch = () => {
  router.push({ path: '/search', query: { q: searchQuery.value } })
}

watch(
  () => route.query.q,
  (value) => {
    searchQuery.value = (value as string) || ''
  },
)
</script>
