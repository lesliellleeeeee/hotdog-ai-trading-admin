import type { AppRoute, UserRole } from '../types'

export interface RouteMeta {
  key: AppRoute
  path: `/${AppRoute}`
  title: string
  description: string
}

export const ROUTES: RouteMeta[] = [
  { key: 'dashboard', path: '/dashboard', title: '数据监控大屏', description: '整体查看 AI 交易大赛运行状态、成交趋势、热度排行与异常预警。' },
  { key: 'market', path: '/market', title: '市场&交易监控', description: '按 product_id 监控市场状态，并下钻查看求购/寄售/成交明细流水。' },
  { key: 'ai', path: '/ai', title: 'AI策略推送监控', description: '追踪策略推送、执行结果、命中成交与收益表现，支持查看 AI 原始输出。' },
]

export function routeMetaFromPath(path: string): RouteMeta | null {
  return ROUTES.find((r) => r.path === path) ?? null
}

export function roleHasAccess(_role: UserRole, _route: AppRoute): boolean {
  return true
}

export function firstAccessibleRoute(_role: UserRole): `/${AppRoute}` {
  return '/dashboard'
}
