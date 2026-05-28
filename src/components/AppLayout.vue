<template>
  <div :class="['appShell', sidebarCollapsed ? 'appShell--collapsed' : '']">
    <Sidebar
      :current-path="path"
      :collapsed="sidebarCollapsed"
      :user="user"
      @toggle-collapsed="toggleSidebar"
      @logout="logout"
      @navigate="navigate"
    />
    <div class="main">
      <Header :title="meta?.title ?? 'HOTDOG'" :description="meta?.description ?? ''">
        <template #right>
          <TimeFilter v-if="showTimeFilter" v-model="dashboardRange" />
        </template>
      </Header>
      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, provide, ref, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { routeMetaFromPath } from '../app/routes'
import { appDataKey, dashboardRangeKey } from '../app/keys'
import type { AuthUser, DashboardRange, PromptRow } from '../types'
import { aiStrategies as initialStrategies, prompts as initialPrompts } from '../mock/data'
import Header from './Header.vue'
import Sidebar from './Sidebar.vue'
import TimeFilter from './TimeFilter.vue'

const SIDEBAR_COLLAPSED_KEY = 'hotdog_admin_sidebar_collapsed_v1'

const props = defineProps<{ path: string }>()
const router = useRouter()

const user = ref<AuthUser | null>(null)
watchEffect(() => {
  const raw = localStorage.getItem('hotdog_admin_user') ?? sessionStorage.getItem('hotdog_admin_user')
  try {
    user.value = raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    user.value = null
  }
})

function normalizePromptStatus(status: PromptRow['status']): PromptRow['status'] {
  return status === '生效中' ? '生效中' : '已停用'
}

function normalizePrompts(list: PromptRow[]) {
  const normalized = list.map((p) => ({ ...p, status: normalizePromptStatus(p.status) }))
  const active = normalized.find((p) => p.status === '生效中') ?? normalized[0] ?? null
  if (!active) return normalized
  return normalized.map((p) => (p.version === active.version ? { ...p, status: '生效中' as const } : { ...p, status: '已停用' as const }))
}

provide(appDataKey, { prompts: normalizePrompts(initialPrompts), strategies: initialStrategies })

const dashboardRange = ref<DashboardRange>('24h')
provide(dashboardRangeKey, dashboardRange)

const meta = computed(() => routeMetaFromPath(props.path))
const showTimeFilter = computed(() => ['/dashboard', '/market', '/ai'].includes(props.path))

const sidebarCollapsed = ref<boolean>(() => {
  try {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1'
  } catch {
    return false
  }
})

watchEffect(() => {
  try {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, sidebarCollapsed.value ? '1' : '0')
  } catch {
    // ignore
  }
})

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

function navigate(nextPath: string) {
  router.push(nextPath)
}

function logout() {
  localStorage.removeItem('hotdog_admin_user')
  sessionStorage.removeItem('hotdog_admin_user')
  router.replace('/login')
}
</script>
