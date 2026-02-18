<template>
  <AppCard class="p-8">
    <div class="mb-6 text-center">
      <h1 class="text-3xl font-bold text-green-600">জনস্বার্থ</h1>
      <p class="mt-2 text-sm text-gray-500">নাগরিক অভিযোগ প্ল্যাটফর্ম</p>
    </div>

    <div class="mb-6 grid grid-cols-2 gap-3">
      <AppButton variant="outline" @click="quickUserLogin">ব্যবহারকারী লগইন</AppButton>
      <AppButton @click="quickAdminLogin">সুপার অ্যাডমিন লগইন</AppButton>
    </div>

    <form class="space-y-4" @submit.prevent="submitLogin">
      <AppInput v-model="email" label="ইমেইল" placeholder="আপনার ইমেইল" type="email" />
      <AppInput v-model="password" label="পাসওয়ার্ড" placeholder="আপনার পাসওয়ার্ড" type="password" />
      <p v-if="errorMessage" class="text-sm text-red-600">{{ errorMessage }}</p>
      <AppButton type="submit" block>লগইন করুন</AppButton>
    </form>

    <button class="mt-5 text-sm text-green-700 hover:underline" @click="continueGuest">
      গেস্ট হিসেবে চালিয়ে যান
    </button>

    <div class="mt-6 rounded-2xl bg-gray-50 p-3 text-xs text-gray-500">
      <p>ব্যবহারকারী: user@demo.com / demo123</p>
      <p>অ্যাডমিন: admin@demo.com / admin123</p>
    </div>
  </AppCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '../../components/ui/AppButton.vue'
import AppCard from '../../components/ui/AppCard.vue'
import AppInput from '../../components/ui/AppInput.vue'
import { quickLoginCredentials } from '../../data/mockData'
import { useAuthStore } from '../../store/auth'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const errorMessage = ref('')

const quickUserLogin = () => {
  email.value = quickLoginCredentials.user.email
  password.value = quickLoginCredentials.user.password
  auth.quickLogin('user')
  router.push('/')
}

const quickAdminLogin = () => {
  email.value = quickLoginCredentials.admin.email
  password.value = quickLoginCredentials.admin.password
  auth.quickLogin('admin')
  router.push('/admin/dashboard')
}

const submitLogin = () => {
  const ok = auth.login(email.value, password.value)
  if (!ok) {
    errorMessage.value = 'ইমেইল বা পাসওয়ার্ড সঠিক নয়'
    return
  }

  errorMessage.value = ''

  if (auth.role === 'admin') {
    router.push('/admin/dashboard')
  } else {
    router.push('/')
  }
}

const continueGuest = () => {
  auth.continueAsGuest()
  router.push('/')
}
</script>
