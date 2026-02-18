import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { quickLoginCredentials } from '../data/mockData'
import type { UserRole } from '../types'

const AUTH_STORAGE_KEY = 'jonosartho_auth'

interface AuthState {
  role: UserRole
  name: string
  email: string
  isLoggedIn: boolean
}

const defaultState: AuthState = {
  role: 'guest',
  name: 'Guest',
  email: '',
  isLoggedIn: false,
}

export const useAuthStore = defineStore('auth', () => {
  const role = ref<UserRole>(defaultState.role)
  const name = ref(defaultState.name)
  const email = ref(defaultState.email)
  const isLoggedIn = ref(defaultState.isLoggedIn)

  const isAdmin = computed(() => role.value === 'admin' && isLoggedIn.value)
  const isGuest = computed(() => role.value === 'guest')

  const persist = () => {
    const payload: AuthState = {
      role: role.value,
      name: name.value,
      email: email.value,
      isLoggedIn: isLoggedIn.value,
    }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload))
  }

  const hydrate = () => {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return

    try {
      const parsed = JSON.parse(raw) as Partial<AuthState>
      role.value = parsed.role ?? defaultState.role
      name.value = parsed.name ?? defaultState.name
      email.value = parsed.email ?? defaultState.email
      isLoggedIn.value = parsed.isLoggedIn ?? defaultState.isLoggedIn
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }

  const login = (userEmail: string, userPassword: string) => {
    if (userEmail === quickLoginCredentials.user.email && userPassword === quickLoginCredentials.user.password) {
      role.value = 'user'
      name.value = quickLoginCredentials.user.name
      email.value = userEmail
      isLoggedIn.value = true
      persist()
      return true
    }

    if (userEmail === quickLoginCredentials.admin.email && userPassword === quickLoginCredentials.admin.password) {
      role.value = 'admin'
      name.value = quickLoginCredentials.admin.name
      email.value = userEmail
      isLoggedIn.value = true
      persist()
      return true
    }

    return false
  }

  const quickLogin = (nextRole: Exclude<UserRole, 'guest'>) => {
    if (nextRole === 'user') {
      role.value = 'user'
      name.value = quickLoginCredentials.user.name
      email.value = quickLoginCredentials.user.email
    } else {
      role.value = 'admin'
      name.value = quickLoginCredentials.admin.name
      email.value = quickLoginCredentials.admin.email
    }
    isLoggedIn.value = true
    persist()
  }

  const continueAsGuest = () => {
    role.value = 'guest'
    name.value = 'Guest'
    email.value = ''
    isLoggedIn.value = false
    persist()
  }

  const logout = () => {
    role.value = defaultState.role
    name.value = defaultState.name
    email.value = defaultState.email
    isLoggedIn.value = defaultState.isLoggedIn
    persist()
  }

  return {
    role,
    name,
    email,
    isLoggedIn,
    isAdmin,
    isGuest,
    hydrate,
    login,
    quickLogin,
    continueAsGuest,
    logout,
  }
})
