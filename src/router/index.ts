import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../layouts/AdminLayout.vue'
import AuthLayout from '../layouts/AuthLayout.vue'
import PublicLayout from '../layouts/PublicLayout.vue'
import DashboardPage from '../pages/admin/DashboardPage.vue'
import CategoriesPage from '../pages/admin/CategoriesPage.vue'
import ComponentsPage from '../pages/admin/ComponentsPage.vue'
import PartiesPage from '../pages/admin/PartiesPage.vue'
import PostReviewPage from '../pages/admin/PostReviewPage.vue'
import PostsManagePage from '../pages/admin/PostsManagePage.vue'
import SeatsPage from '../pages/admin/SeatsPage.vue'
import UsersPage from '../pages/admin/UsersPage.vue'
import CategoryPage from '../pages/public/CategoryPage.vue'
import HomePage from '../pages/public/HomePage.vue'
import LoginPage from '../pages/public/LoginPage.vue'
import PostDetailPage from '../pages/public/PostDetailPage.vue'
import SearchResultsPage from '../pages/public/SearchResultsPage.vue'
import SubmitReportPage from '../pages/public/SubmitReportPage.vue'
import { useAuthStore } from '../store/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: PublicLayout,
      children: [
        { path: '', name: 'home', component: HomePage },
        { path: 'post/:id', name: 'post-detail', component: PostDetailPage },
        { path: 'submit', name: 'submit', component: SubmitReportPage },
        { path: 'category/:slug', name: 'category', component: CategoryPage },
        { path: 'search', name: 'search', component: SearchResultsPage },
      ],
    },
    {
      path: '/',
      component: AuthLayout,
      children: [{ path: 'login', name: 'login', component: LoginPage }],
    },
    {
      path: '/admin',
      component: AdminLayout,
      meta: { requiresAdmin: true },
      children: [
        { path: '', redirect: '/admin/dashboard' },
        { path: 'dashboard', name: 'admin-dashboard', component: DashboardPage },
        { path: 'posts/review', name: 'admin-post-review', component: PostReviewPage },
        { path: 'posts', name: 'admin-posts', component: PostsManagePage },
        { path: 'categories', name: 'admin-categories', component: CategoriesPage },
        { path: 'seats', name: 'admin-seats', component: SeatsPage },
        { path: 'parties', name: 'admin-parties', component: PartiesPage },
        { path: 'users', name: 'admin-users', component: UsersPage },
        { path: 'components', name: 'admin-components', component: ComponentsPage },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAdmin && auth.role !== 'admin') {
    return '/login'
  }

  return true
})

export default router
