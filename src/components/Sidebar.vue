<template>
  <aside :class="['sidebar', collapsed ? 'sidebar--collapsed' : '']">
    <div class="sidebar__brand">
      <img class="brandLogoImg" :src="logoUrl" alt="HOTDOG" />
      <div class="brandText">
        <div class="brandText__name">HOTDOG</div>
        <div class="brandText__sub">AI交易大赛 · Admin</div>
      </div>
      <button
        class="icon-btn sidebar__toggle"
        type="button"
        :aria-label="collapsed ? '展开侧边栏' : '收起侧边栏'"
        @click="$emit('toggle-collapsed')"
      >
        <Icon name="menu" :size="18" />
      </button>
    </div>

    <div class="sidebar__sectionTitle">导航</div>
    <nav class="sidebar__nav">
      <button
        v-for="r in navRoutes"
        :key="r.key"
        type="button"
        :class="['sideItem', currentPath === r.path ? 'sideItem--active' : '']"
        @click="$emit('navigate', r.path)"
      >
        <Icon :name="routeIcon[r.key]" :size="18" />
        <span class="sideItem__label">{{ r.title }}</span>
        <span v-if="collapsed" class="sideItem__toast">{{ r.title }}</span>
      </button>
    </nav>

    <div class="sidebar__footer">
      <div class="sidebarSystem">
        <div v-if="collapsed" class="sidebarSystem__icons" aria-label="系统信息">
          <button class="icon-btn sidebarSystem__icon" type="button" :title="username" aria-label="用户信息">
            <Icon name="user" :size="18" />
          </button>
          <button class="icon-btn sidebarSystem__icon" type="button" :title="now" aria-label="当前系统时间">
            <Icon name="clock" :size="18" />
          </button>
          <button class="icon-btn sidebarSystem__icon" type="button" title="退出登录" aria-label="退出登录" @click="$emit('logout')">
            <Icon name="logout" :size="18" />
          </button>
        </div>
        <div v-else class="sidebarSystem__full">
          <div class="sidebarSystem__userRow">
            <Icon name="user" :size="16" tone="rgba(255,255,255,0.85)" />
            <span class="sidebarSystem__userName">{{ username }}</span>
          </div>
          <div class="sidebarSystem__time mono">{{ now }}</div>
          <button class="btn btn-ghost btn-sm sidebarSystem__logout" type="button" @click="$emit('logout')">
            <Icon name="logout" :size="16" />
            退出登录
          </button>
        </div>
      </div>
      <div class="sidebar__hint">
        <div class="hintDot" />
        <div class="hintText">Mock 数据模式</div>
      </div>
      <div class="sidebar__copyright">© {{ year }} HOTDOG</div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import type { AppRoute, AuthUser } from '../types'
import { ROUTES, roleHasAccess } from '../app/routes'
import Icon from './Icon.vue'
import logoUrl from '../assets/hotdog-logo.svg'

type IconName =
  | 'trend'
  | 'bolt'
  | 'bot'
  | 'alert'
  | 'coins'
  | 'activity'
  | 'clock'
  | 'search'
  | 'filter'
  | 'copy'
  | 'logout'
  | 'user'
  | 'systemUser'
  | 'menu'
  | 'close'
  | 'chevronDown'
  | 'external'
  | 'info'

const props = withDefaults(
  defineProps<{
    currentPath: string
    user: AuthUser | null
    collapsed?: boolean
  }>(),
  { collapsed: false }
)

defineEmits<{
  (e: 'toggle-collapsed'): void
  (e: 'logout'): void
  (e: 'navigate', path: string): void
}>()

const routeIcon: Record<AppRoute, IconName> = {
  dashboard: 'activity',
  market: 'trend',
  ai: 'bolt',
}

function pad2(n: number) {
  return String(n).padStart(2, '0')
}

function formatNow(d: Date) {
  const yyyy = d.getFullYear()
  const MM = pad2(d.getMonth() + 1)
  const DD = pad2(d.getDate())
  const HH = pad2(d.getHours())
  const mm = pad2(d.getMinutes())
  const ss = pad2(d.getSeconds())
  return `${yyyy}-${MM}-${DD} ${HH}:${mm}:${ss}`
}

const year = new Date().getFullYear()

const now = ref(formatNow(new Date()))
let timer: number | null = null
onMounted(() => {
  timer = window.setInterval(() => {
    now.value = formatNow(new Date())
  }, 1000)
})
onUnmounted(() => {
  if (timer != null) window.clearInterval(timer)
})

const username = computed(() => props.user?.username ?? '-')
const role = computed(() => props.user?.role ?? '超级管理员')

const navRoutes = computed(() => {
  return ROUTES.filter((r) => roleHasAccess(role.value, r.key))
})
</script>
