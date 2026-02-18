import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import AppAlert from './components/ui/AppAlert.vue'
import AppAvatar from './components/ui/AppAvatar.vue'
import AppBadge from './components/ui/AppBadge.vue'
import AppBreadcrumb from './components/ui/AppBreadcrumb.vue'
import AppButton from './components/ui/AppButton.vue'
import AppCard from './components/ui/AppCard.vue'
import AppCategoryBadge from './components/ui/AppCategoryBadge.vue'
import AppDropdown from './components/ui/AppDropdown.vue'
import AppFileUpload from './components/ui/AppFileUpload.vue'
import AppInput from './components/ui/AppInput.vue'
import AppLocationTag from './components/ui/AppLocationTag.vue'
import AppModal from './components/ui/AppModal.vue'
import AppNavbar from './components/ui/AppNavbar.vue'
import AppPagination from './components/ui/AppPagination.vue'
import AppReactionPicker from './components/ui/AppReactionPicker.vue'
import AppSearchBar from './components/ui/AppSearchBar.vue'
import AppSelect from './components/ui/AppSelect.vue'
import AppSidebar from './components/ui/AppSidebar.vue'
import AppStatCard from './components/ui/AppStatCard.vue'
import AppTable from './components/ui/AppTable.vue'
import AppTabs from './components/ui/AppTabs.vue'
import AppTextarea from './components/ui/AppTextarea.vue'
import AppToast from './components/ui/AppToast.vue'
import AppVoteButton from './components/ui/AppVoteButton.vue'
import router from './router'
import { useAuthStore } from './store/auth'
import { usePostsStore } from './store/posts'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

const authStore = useAuthStore()
const postsStore = usePostsStore()
authStore.hydrate()
postsStore.hydrate()

app.component('AppButton', AppButton)
app.component('AppInput', AppInput)
app.component('AppTextarea', AppTextarea)
app.component('AppSelect', AppSelect)
app.component('AppModal', AppModal)
app.component('AppBadge', AppBadge)
app.component('AppCard', AppCard)
app.component('AppAvatar', AppAvatar)
app.component('AppDropdown', AppDropdown)
app.component('AppPagination', AppPagination)
app.component('AppAlert', AppAlert)
app.component('AppToast', AppToast)
app.component('AppTabs', AppTabs)
app.component('AppTable', AppTable)
app.component('AppFileUpload', AppFileUpload)
app.component('AppVoteButton', AppVoteButton)
app.component('AppReactionPicker', AppReactionPicker)
app.component('AppStatCard', AppStatCard)
app.component('AppSidebar', AppSidebar)
app.component('AppNavbar', AppNavbar)
app.component('AppBreadcrumb', AppBreadcrumb)
app.component('AppSearchBar', AppSearchBar)
app.component('AppCategoryBadge', AppCategoryBadge)
app.component('AppLocationTag', AppLocationTag)

app.mount('#app')
