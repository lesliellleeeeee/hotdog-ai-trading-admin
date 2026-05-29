<template>
  <div class="page">
    <Tabs :items="mainTabs" :value="mainTab" @change="setMainTab" />

    <template v-if="mainTab === 'push'">
      <div class="card">
        <div class="card__head">
          <div class="card__title">当前生效 Prompt</div>
        </div>

        <div v-if="activePrompt" class="aiPromptCompact">
          <div class="aiPromptCompact__meta">
            <div class="kv">
              <div class="kv__label">当前生效版本</div>
              <div class="mono strong">{{ activePrompt.version }}</div>
            </div>
            <div class="kv">
              <div class="kv__label">状态</div>
              <div>
                <StatusBadge label="生效中" tone="green" size="sm" />
              </div>
            </div>
            <div class="kv">
              <div class="kv__label">最近更新时间</div>
              <div class="mono">{{ activePrompt.updatedAt }}</div>
            </div>
          </div>
          <div class="aiPromptCompact__actions">
            <button
              class="btn btn-primary btn-sm"
              type="button"
              @click="openPrompt(activePrompt.version)"
            >
              查看Prompt
            </button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card__head">
          <div class="card__title">策略列表</div>
        </div>
        <div class="tableWrap">
          <div class="table table--dense" :style="{ minWidth: '680px' }">
            <div class="table__head" :style="{ gridTemplateColumns: '240px 1fr 190px 42px' }">
              <div class="table__cell table__cell--head align-left" title="策略">策略</div>
              <div class="table__cell table__cell--head align-left" title="适用用户标签">适用用户标签</div>
              <div class="table__cell table__cell--head align-left" title="更新时间">更新时间</div>
              <div class="table__cell table__cell--head align-center">&nbsp;</div>
            </div>
            <div class="table__body">
              <div v-for="p in strategyPacks" :key="p.key">
                <div
                  class="table__row table__row--clickable"
                  :style="{ gridTemplateColumns: '240px 1fr 190px 42px' }"
                  role="button"
                  tabindex="0"
                  @click="expandedPackKey = expandedPackKey === p.key ? null : p.key"
                  @keydown.enter.prevent="expandedPackKey = expandedPackKey === p.key ? null : p.key"
                  @keydown.space.prevent="expandedPackKey = expandedPackKey === p.key ? null : p.key"
                >
                  <div class="table__cell align-left" :title="p.name">
                    <span class="strong">{{ p.name }}</span>
                  </div>
                  <div class="table__cell align-left" :title="(p.targetUserTags ?? []).join('、') || '-'">
                    <span class="muted">{{ (p.targetUserTags ?? []).join('、') || '-' }}</span>
                  </div>
                  <div class="table__cell align-left" :title="p.updatedAt">
                    <span class="mono muted">{{ p.updatedAt }}</span>
                  </div>
                  <div class="table__cell align-center">
                    <Icon name="chevronDown" :size="16" tone="rgba(255,255,255,0.55)" :style="expandedPackKey === p.key ? undefined : { transform: 'rotate(-90deg)' }" />
                  </div>
                </div>
                <div v-if="expandedPackKey === p.key" class="table__row" :style="{ gridTemplateColumns: '1fr' }">
                  <div class="table__cell table__cell--wrap">
                    <div class="aiPackExpand">
                      <pre class="pre">{{ p.content }}</pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card__head">
          <div class="card__title">推送记录</div>
        </div>

        <div class="toolbar toolbar--inner">
          <div class="toolbar__left">
            <div class="inputWrap">
              <Icon name="search" :size="16" />
              <input v-model="q" class="input input--inline" placeholder="搜索 推送ID / 策略名 / 用户ID / 藏品" />
            </div>
            <div class="selectWrap">
              <Icon name="filter" :size="16" />
              <select v-model="strategyPackKey" class="select">
                <option value="全部">策略：全部</option>
                <option v-for="s in strategyPacks" :key="s.key" :value="s.key">{{ s.name }}</option>
              </select>
            </div>
            <div class="selectWrap">
              <Icon name="filter" :size="16" />
              <select v-model="tag" class="select">
                <option value="全部">用户标签：全部</option>
                <option v-for="t in allTags" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>
            <div class="selectWrap">
              <Icon name="filter" :size="16" />
              <select v-model="action" class="select">
                <option value="全部">推荐动作：全部</option>
                <option value="推荐收藏">推荐收藏</option>
                <option value="推荐寄售">推荐寄售</option>
                <option value="暂不操作">暂不操作</option>
                <option value="风险提醒">风险提醒</option>
                <option value="调整寄售价">调整寄售价</option>
              </select>
            </div>
            <div class="selectWrap">
              <Icon name="filter" :size="16" />
              <select v-model="status" class="select">
                <option value="全部">状态：全部</option>
                <option value="已生成">已生成</option>
                <option value="已推送">已推送</option>
                <option value="已执行">已执行</option>
                <option value="未执行">未执行</option>
                <option value="执行失败">执行失败</option>
                <option value="已成交">已成交</option>
                <option value="已失效">已失效</option>
              </select>
            </div>
          </div>
          <div class="toolbar__right">
            <span class="muted">{{ filteredPushes.length }} 条</span>
          </div>
        </div>

        <div class="cardScroll cardScroll--lg">
          <DataTable
            dense
            :columns="pushColumns"
            :rows="filteredPushes"
            :row-key="(r) => r.strategyId"
            :on-row-click="(r) => (pushDetail = r)"
          />
        </div>
      </div>

      <DetailModal
        :open="Boolean(pushDetail)"
        :title="pushDetail ? `推送详情 · ${pushDetail.pushId ?? pushDetail.strategyId}` : ''"
        :subtitle="
          pushDetail
            ? `${pushDetail.strategyName} · ${(pushDetail.userTags ?? []).join('、') || '-'} · ${pushDetail.strategyVersion ?? '-'} · ${pushDetail.promptVersion} · ${pushDetail.userId ?? '-'} · ${pushDetail.collection} / ${pushDetail.productId}`
            : ''
        "
        :width="960"
        @close="pushDetail = null"
      >
        <div v-if="pushDetail" class="modalGrid">
          <div class="card card--soft">
            <div class="card__head">
              <div class="card__title">推送信息</div>
              <div class="card__sub">
                状态 <StatusBadge :label="pushDetail.status" :tone="statusTone(pushDetail.status)" size="sm" />
              </div>
            </div>
            <pre class="pre">{{ toJsonPretty(detailPayload ?? {}) }}</pre>
          </div>
          <div class="card card--soft">
            <div class="card__head">
              <div class="card__title">AI 原始输出 JSON</div>
              <div class="card__sub">用于定位字段缺失/逻辑冲突/风险提醒等问题</div>
            </div>
            <pre class="pre">{{ toJsonPretty(pushDetail.aiOutputJson) }}</pre>
          </div>
        </div>
      </DetailModal>
    </template>

    <template v-else>
      <div class="card">
        <div class="card__head">
          <div class="card__title">推送健康总览</div>
        </div>
        <div class="kvGrid kvGrid--tight">
          <div class="kvItem">
            <div class="kvItem__k">推送数</div>
            <div class="kvItem__v mono">{{ formatNumber(health.pushTotal) }}</div>
          </div>
          <div class="kvItem">
            <div class="kvItem__k">报错数</div>
            <div class="kvItem__v mono">{{ formatNumber(health.errorCount) }}</div>
          </div>
          <div class="kvItem">
            <div class="kvItem__k">报错率</div>
            <div class="kvItem__v mono">{{ formatPercent(health.errorRatePct, 2) }}</div>
          </div>
          <div class="kvItem">
            <div class="kvItem__k">
              执行数
              <span class="kpiTip" aria-label="提示" @mouseenter="(e) => showKpiToast(e, '执行数口径', '状态为「已执行」或「已成交」的推送数（1条推送计1次）')" @mousemove="(e) => showKpiToast(e, '执行数口径', '状态为「已执行」或「已成交」的推送数（1条推送计1次）')" @mouseleave="kpiToast = null">
                <Icon name="info" :size="14" tone="rgba(255,255,255,0.55)" />
              </span>
            </div>
            <div class="kvItem__v mono">{{ formatNumber(health.executed) }}</div>
          </div>
          <div class="kvItem">
            <div class="kvItem__k">
              成交数
              <span class="kpiTip" aria-label="提示" @mouseenter="(e) => showKpiToast(e, '成交数口径', '状态为「已成交」的推送数（1条推送计1次）')" @mousemove="(e) => showKpiToast(e, '成交数口径', '状态为「已成交」的推送数（1条推送计1次）')" @mouseleave="kpiToast = null">
                <Icon name="info" :size="14" tone="rgba(255,255,255,0.55)" />
              </span>
            </div>
            <div class="kvItem__v mono">{{ formatNumber(health.dealt) }}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card__head">
          <div class="card__title">异常推送列表</div>
          <div class="card__sub">支持推荐动作筛选，点击 Bug ID 查看详情</div>
        </div>

        <div class="toolbar toolbar--inner">
          <div class="toolbar__left">
            <div class="inputWrap">
              <Icon name="search" :size="16" />
              <input v-model="bugQ" class="input input--inline" placeholder="搜索 BugID / 推送ID / 用户ID / 藏品系列" />
            </div>
            <div class="selectWrap">
              <Icon name="filter" :size="16" />
              <select v-model="bugAction" class="select">
                <option v-for="t in bugActionOptions" :key="t" :value="t">推荐动作：{{ t }}</option>
              </select>
            </div>
          </div>
          <div class="toolbar__right">
            <span class="muted">{{ filteredBugs.length }} 条</span>
          </div>
        </div>

        <DataTable dense :columns="bugColumns" :rows="filteredBugs" :row-key="(r) => r.bugId" :on-row-click="(r) => (bugDetail = r)" />
      </div>

      <DetailModal
        :open="Boolean(bugDetail)"
        :title="bugDetail ? `异常详情 · ${bugDetail.bugId}` : ''"
        :subtitle="bugDetail ? `${bugDetail.type} · ${bugDetail.time}` : ''"
        :width="980"
        @close="bugDetail = null"
      >
        <div v-if="bugDetail" class="modalGrid">
          <div class="abnormalHighlight">
            <div class="abnormalHighlight__top">
              <StatusBadge :label="bugDetail.type" tone="purple" size="sm" />
              <span class="mono strong">{{ bugDetail.bugId }}</span>
              <span class="mono muted">{{ bugDetail.time }}</span>
            </div>
            <div class="abnormalHighlight__desc">{{ bugDetail.description }}</div>
            <div class="abnormalHighlight__meta">
              <span class="mono">{{ bugDetail.pushId ?? bugDetail.strategyId }}</span>
              <span class="dotSep">·</span>
              <span class="strong">{{ bugDetail.collection }}</span>
              <span class="muted">/</span>
              <span class="mono">{{ bugDetail.productId ?? '-' }}</span>
              <span class="dotSep">·</span>
              <StatusBadge :label="bugDetail.action ?? '-'" tone="purple" size="sm" />
            </div>
          </div>
          <div class="card card--soft">
            <div class="card__head">
              <div class="card__title">异常信息（JSON）</div>
              <div class="card__sub">只读查看（不展示风险等级/处理状态/处理人）</div>
            </div>
            <pre class="pre">{{ toJsonPretty(bugDetailPayload ?? {}) }}</pre>
          </div>
          <div class="card card--soft">
            <div class="card__head">
              <div class="card__title">AI原始输出</div>
              <div class="card__sub">用于复现与定位问题</div>
            </div>
            <pre class="pre">{{ toJsonPretty(bugDetail.aiOutputJson) }}</pre>
          </div>
        </div>
      </DetailModal>
    </template>

    <teleport to="body">
      <div
        v-if="kpiToast"
        class="barlistToast"
        :class="kpiToast.placeBelow ? 'barlistToast--below' : ''"
        role="tooltip"
        :aria-label="kpiToast.title"
        :style="{ left: `${kpiToast.x}px`, top: `${kpiToast.y}px` }"
      >
        <div class="barlistToast__value">{{ kpiToast.title }}</div>
        <div class="barlistToast__hint">{{ kpiToast.hint }}</div>
      </div>
    </teleport>

    <DetailModal :open="promptOpen" title="查看编排Prompt" :subtitle="selectedPrompt ? `${selectedPrompt.version}` : ''" :width="980" @close="promptOpen = false">
      <div class="modalGrid">
        <div class="card card--soft">
          <div class="card__head">
            <div class="card__title">Prompt配置</div>
            <div class="card__sub">只读查看（当前后台不支持 Prompt/策略改动）</div>
          </div>
          <div style="padding: 14px">
            <div class="formGrid">
              <label class="field">
                <div class="field__label">选择Prompt版本</div>
                <select v-model="promptViewVersion" class="select select--block">
                  <option v-for="p in prompts" :key="p.version" :value="p.version">{{ p.version }}</option>
                </select>
              </label>
            </div>

            <div class="muted" style="margin-top: 14px; margin-bottom: 8px">Prompt内容</div>
            <pre class="pre">{{ promptPretty }}</pre>

            <div class="row" style="justify-content: flex-end; margin-top: 12px">
              <button class="btn btn-ghost btn-sm" type="button" @click="closePrompt">
                关闭
              </button>
            </div>
          </div>
        </div>
      </div>
    </DetailModal>
  </div>
</template>

<script setup lang="ts">
import { computed, h, inject, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DataTable from '../components/DataTable.vue'
import DetailModal from '../components/DetailModal.vue'
import Icon from '../components/Icon.vue'
import StatusBadge from '../components/StatusBadge.vue'
import Tabs from '../components/Tabs.vue'
import { appDataKey, dashboardRangeKey } from '../app/keys'
import { bugs as initialBugs, strategies as pushRecords } from '../mock/data'
import type { ActionType, BugRow, DashboardRange, PromptRow, StrategyRow, StrategyStatus, UserTag } from '../types'
import { clamp, formatCny, formatNumber, formatPercent, toJsonPretty } from '../utils/format'

function statusTone(status: StrategyStatus) {
  if (status === '已成交') return 'green'
  if (status === '执行失败') return 'red'
  if (status === '已执行') return 'cyan'
  if (status === '已推送') return 'orange'
  if (status === '已失效') return 'neutral'
  return 'neutral'
}

function normalizeTag(tag?: string): tag is UserTag {
  return tag === '新手' || tag === '活跃交易' || tag === '高净值' || tag === '风险厌恶' || tag === '高频交易' || tag === '观察用户'
}

const route = useRoute()
const router = useRouter()

const appData = inject(appDataKey)!
const rangeRef = inject(dashboardRangeKey)!
const strategyPacks = computed(() => appData.strategies)
const prompts = computed(() => appData.prompts as PromptRow[])
const activePrompt = computed(() => prompts.value.find((p) => p.status === '生效中') ?? prompts.value[0] ?? null)

function parseDateTime(s: string) {
  const ms = Date.parse(s.replace(' ', 'T'))
  return Number.isFinite(ms) ? ms : 0
}
function windowMs(range: DashboardRange) {
  if (range === '24h') return 24 * 60 * 60 * 1000
  if (range === '7d') return 7 * 24 * 60 * 60 * 1000
  if (range === '15d') return 15 * 24 * 60 * 60 * 1000
  if (range === '30d') return 30 * 24 * 60 * 60 * 1000
  return null
}
const timeWindow = computed(() => {
  const allTimes: number[] = []
  for (const r of pushRecords) allTimes.push(parseDateTime(r.pushedAt))
  for (const b of initialBugs) allTimes.push(parseDateTime(b.time))
  const end = Math.max(0, ...allTimes)
  const w = windowMs(rangeRef.value)
  if (!w) return null
  return { start: end - w, end }
})
function inWindow(ts: number) {
  const w = timeWindow.value
  if (!w) return true
  return ts >= w.start && ts <= w.end
}
const windowedPushRecords = computed(() => {
  const filtered = pushRecords.filter((r) => inWindow(parseDateTime(r.pushedAt)))
  return filtered.length ? filtered : pushRecords
})
const windowedBugs = computed(() => {
  const filtered = initialBugs.filter((b) => inWindow(parseDateTime(b.time)))
  return filtered.length ? filtered : initialBugs
})

const mainTabs = computed(() => [
  { key: 'push', label: '策略推送监控', badge: String(windowedPushRecords.value.length) },
  { key: 'abnormal', label: '异常监控', badge: String(windowedBugs.value.length) },
])

const mainTab = ref<'push' | 'abnormal'>((route.query.tab as any) === 'abnormal' ? 'abnormal' : 'push')
watch(
  () => route.query.tab,
  (t) => {
    mainTab.value = t === 'abnormal' ? 'abnormal' : 'push'
  }
)
function setMainTab(t: string) {
  mainTab.value = t === 'abnormal' ? 'abnormal' : 'push'
  router.replace({ path: '/ai', query: mainTab.value === 'abnormal' ? { tab: 'abnormal' } : {} })
}

const strategyPackKey = ref<string>('全部')
const expandedPackKey = ref<string | null>(null)

const pushDetail = ref<StrategyRow | null>(null)
const bugDetail = ref<BugRow | null>(null)
const action = ref<ActionType | '全部'>('全部')
const status = ref<StrategyStatus | '全部'>('全部')
const tag = ref<UserTag | '全部'>('全部')
const q = ref('')

const promptOpen = ref(false)
const promptViewVersion = ref(activePrompt.value?.version ?? prompts.value[0]?.version ?? '')
watch(
  () => activePrompt.value?.version,
  (v) => {
    if (!promptViewVersion.value && v) promptViewVersion.value = v
  }
)
const selectedPrompt = computed(() => prompts.value.find((p) => p.version === promptViewVersion.value) ?? null)

function openPrompt(version: string) {
  promptViewVersion.value = version
  promptOpen.value = true
}

function closePrompt() {
  promptOpen.value = false
  if (activePrompt.value) promptViewVersion.value = activePrompt.value.version
}

const bugQ = ref('')
const bugAction = ref<ActionType | '全部'>('全部')
const bugs = computed(() => windowedBugs.value)

const allTags = computed(() => {
  const set = new Set<UserTag>()
  for (const r of windowedPushRecords.value) {
    for (const t of r.userTags ?? []) {
      if (normalizeTag(t)) set.add(t)
    }
  }
  return Array.from(set.values())
})

const filteredPushes = computed(() => {
  const keyword = q.value.trim()
  return windowedPushRecords.value.filter((r) => {
    if (strategyPackKey.value !== '全部' && r.strategyKey !== strategyPackKey.value) return false
    if (tag.value !== '全部' && !(r.userTags ?? []).includes(tag.value)) return false
    if (action.value !== '全部' && (r.action ?? r.type) !== action.value) return false
    if (status.value !== '全部' && r.status !== status.value) return false
    if (!keyword) return true
    return (
      r.strategyId.includes(keyword) ||
      r.strategyName.includes(keyword) ||
      (r.pushId?.includes(keyword) ?? false) ||
      (r.userId?.includes(keyword) ?? false) ||
      r.collection.includes(keyword) ||
      r.productId.includes(keyword)
    )
  })
})

const detailPayload = computed(() => {
  if (!pushDetail.value) return null
  const { robotId: _robotId, ...rest } = pushDetail.value as any
  return rest
})

const bugActionOptions = computed(() => {
  const set = new Set<ActionType>()
  for (const b of bugs.value) if (b.action) set.add(b.action)
  return ['全部' as const, ...Array.from(set.values())]
})

const filteredBugs = computed(() => {
  const keyword = bugQ.value.trim()
  return bugs.value.filter((b) => {
    if (bugAction.value !== '全部' && b.action !== bugAction.value) return false
    if (!keyword) return true
    return (
      b.bugId.includes(keyword) ||
      (b.pushId?.includes(keyword) ?? false) ||
      b.strategyId.includes(keyword) ||
      (b.userId?.includes(keyword) ?? false) ||
      b.collection.includes(keyword) ||
      (b.productId?.includes(keyword) ?? false)
    )
  })
})

const bugDetailPayload = computed(() => {
  if (!bugDetail.value) return null
  const { risk: _risk, status: _status, handler: _handler, ...rest } = bugDetail.value as any
  return rest
})

const health = computed(() => {
  const pushTotal = windowedPushRecords.value.length
  const executed = windowedPushRecords.value.filter((r) => r.status === '已执行' || r.status === '已成交').length
  const dealt = windowedPushRecords.value.filter((r) => r.status === '已成交').length
  const pushIdSet = new Set<string>()
  for (const r of windowedPushRecords.value) pushIdSet.add(r.pushId ?? r.strategyId)
  const errorPushIds = new Set<string>()
  for (const b of bugs.value) {
    const pid = b.pushId ?? b.strategyId
    if (pid && pushIdSet.has(pid)) errorPushIds.add(pid)
  }
  const errorCount = errorPushIds.size
  const errorRatePct = pushTotal <= 0 ? 0 : (errorCount / pushTotal) * 100
  return { pushTotal, errorCount, errorRatePct, executed, dealt }
})

const pushColumns = computed(() => [
  { key: 'time', title: '推送时间', width: 170, render: (r: StrategyRow) => h('span', { class: 'mono muted' }, r.pushedAt) },
  { key: 'sn', title: '策略', width: 140, render: (r: StrategyRow) => h('span', { class: 'strong' }, r.strategyName) },
  { key: 'tags', title: '用户标签', width: 140, render: (r: StrategyRow) => h('span', { class: 'muted' }, (r.userTags ?? []).join('、') || '-') },
  { key: 'uid', title: '用户ID', width: 100, render: (r: StrategyRow) => h('span', { class: 'mono' }, r.userId ?? '-') },
  {
    key: 'ava',
    title: '购买分身',
    width: 90,
    align: 'center',
    render: (r: StrategyRow) => h(StatusBadge, { label: r.aiAvatarPurchased ? '是' : '否', tone: r.aiAvatarPurchased ? 'green' : 'neutral', size: 'sm' }),
  },
  { key: 'col', title: '藏品系列', width: 120, render: (r: StrategyRow) => h('span', { class: 'strong' }, r.collection) },
  { key: 'act', title: '推荐动作', width: 110, align: 'center', render: (r: StrategyRow) => h(StatusBadge, { label: r.action ?? r.type, tone: 'purple', size: 'sm' }) },
  { key: 'price', title: '推荐价格', width: 110, align: 'right', render: (r: StrategyRow) => h('span', { class: 'mono' }, formatCny(r.recommendedPriceCny)) },
  { key: 'reason', title: '推荐原因', width: '1fr', render: (r: StrategyRow) => h('span', { class: 'muted' }, r.reason) },
  { key: 'status', title: '状态', width: 100, align: 'center', render: (r: StrategyRow) => h(StatusBadge, { label: r.status, tone: statusTone(r.status), size: 'sm' }) },
])

const bugColumns = computed(() => [
  { key: 'id', title: 'Bug ID', width: 120, render: (r: BugRow) => h('span', { class: 'mono strong' }, r.bugId) },
  { key: 'time', title: '发生时间', width: 170, render: (r: BugRow) => h('span', { class: 'mono muted' }, r.time) },
  { key: 'uid', title: '用户ID', width: 100, render: (r: BugRow) => h('span', { class: 'mono' }, r.userId ?? '-') },
  { key: 'col', title: '藏品系列', width: 120, render: (r: BugRow) => h('span', { class: 'strong' }, r.collection) },
  { key: 'act', title: '推荐动作', width: 110, align: 'center', render: (r: BugRow) => h(StatusBadge, { label: r.action ?? '-', tone: 'purple', size: 'sm' }) },
  { key: 'desc', title: '异常说明', width: '1.2fr', render: (r: BugRow) => h('span', { class: 'muted' }, r.description) },
])

type KpiToast = { title: string; hint: string; x: number; y: number; placeBelow: boolean }
const kpiToast = ref<KpiToast | null>(null)
function showKpiToast(e: MouseEvent, title: string, hint: string) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const placeBelow = rect.top < 120
  const x = clamp(rect.left, 12, window.innerWidth - 392)
  const y = placeBelow ? rect.bottom + 10 : rect.top - 10
  kpiToast.value = { title, hint, x, y, placeBelow }
}

const promptPretty = computed(() => {
  const p = selectedPrompt.value
  return toJsonPretty(p ? { version: p.version, keyRules: p.keyRules, inputSpec: p.inputSpec, outputSpec: p.outputSpec, body: p.body } : {})
})
</script>
