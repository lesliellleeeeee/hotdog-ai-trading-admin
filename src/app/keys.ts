import type { InjectionKey, Ref } from 'vue'
import type { DashboardRange, PromptRow, StrategyMeta } from '../types'

export const appDataKey: InjectionKey<{ prompts: PromptRow[]; strategies: StrategyMeta[] }> = Symbol('appData')
export const dashboardRangeKey: InjectionKey<Ref<DashboardRange>> = Symbol('dashboardRange')
