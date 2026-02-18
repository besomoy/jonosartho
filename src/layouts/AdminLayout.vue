<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container grid min-h-screen grid-cols-1 gap-4 py-4 lg:grid-cols-[280px_1fr]">
      <div class="hidden lg:block">
        <AppSidebar :items="sidebarItems" @action="handleSidebarAction" />
      </div>

      <div class="space-y-4">
        <header class="flex items-center justify-between rounded-3xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
          <div class="flex items-center gap-2">
            <button class="rounded-xl p-2 hover:bg-gray-100 lg:hidden" @click="drawerOpen = !drawerOpen">☰</button>
            <p class="text-sm font-semibold text-gray-700">সুপার অ্যাডমিন প্যানেল</p>
          </div>
          <div class="flex items-center gap-3">
            <span class="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">🔔</span>
            <span class="text-sm text-gray-700">{{ auth.name }}</span>
            <AppButton size="sm" variant="outline" @click="logout">লগআউট</AppButton>
          </div>
        </header>

        <div v-if="drawerOpen" class="rounded-3xl border border-gray-100 bg-white p-3 lg:hidden">
          <AppSidebar :items="sidebarItems" @action="handleSidebarAction" />
        </div>

        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '../components/ui/AppButton.vue'
import AppSidebar from '../components/ui/AppSidebar.vue'
import { useAuthStore } from '../store/auth'

const auth = useAuthStore()
const router = useRouter()

const drawerOpen = ref(false)

const sidebarItems = [
  { label: 'ড্যাশবোর্ড', to: '/admin/dashboard', icon: '📊' },
  { label: 'পোস্ট পর্যালোচনা', to: '/admin/posts/review', icon: '📝' },
  { label: 'সকল পোস্ট', to: '/admin/posts', icon: '📚' },
  { label: 'ক্যাটাগরি ব্যবস্থাপনা', to: '/admin/categories', icon: '🏷️' },
  { label: 'সংসদীয় আসন', to: '/admin/seats', icon: '🗺️' },
  { label: 'রাজনৈতিক দল', to: '/admin/parties', icon: '🏛️' },
  { label: 'ব্যবহারকারী', to: '/admin/users', icon: '👥' },
  { label: 'কম্পোনেন্ট লাইব্রেরি', to: '/admin/components', icon: '🧩' },
  { label: 'লগআউট', to: '', icon: '🚪', action: 'logout' },
]

const logout = () => {
  auth.logout()
  router.push('/login')
}

const handleSidebarAction = (action: string) => {
  if (action === 'logout') {
    logout()
  }
}
</script>
