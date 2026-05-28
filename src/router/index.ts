import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import LoginPage from '../pages/Login.vue'
import DashboardPage from '../pages/Dashboard.vue'
import MarketMonitorPage from '../pages/MarketMonitor.vue'
import AIStrategyPage from '../pages/AIStrategy.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/dashboard' },
  { path: '/login', component: LoginPage },
  { path: '/dashboard', component: DashboardPage },
  { path: '/market', component: MarketMonitorPage },
  { path: '/ai', component: AIStrategyPage },
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to) => {
  const authed = Boolean(localStorage.getItem('hotdog_admin_user'))
  if (!authed && to.path !== '/login') return { path: '/login' }
  if (authed && to.path === '/login') return { path: '/dashboard' }
  return true
})
