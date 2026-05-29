<template>
  <div class="page">
    <div class="card">
      <div class="card__head">
        <div class="card__title">藏品系列市场总览</div>
        <div class="card__sub">从系列角度查看状态分布、盘口价差与风险</div>
      </div>
      <DataTable :columns="seriesColumns" :rows="seriesRows" :row-key="(r) => r.collection" :on-row-click="(r) => (selectedSeries = r.collection)" dense />
    </div>

    <section class="split2">
      <DonutChart
        :slices="supplyDonut.slices"
        center-label="4系列供给合计"
        :center-value="`${formatNumber(supplyDonut.total)}张`"
        layout="stack"
        :active-index="activeSupplyIndex"
        @active-index-change="(idx) => (activeSupplyIndex = idx)"
      >
        <template #title>
          <div class="titleWithTip">
            <span>寄售供给排行</span>
            <span class="tip" aria-label="提示" @mouseenter="(e: MouseEvent) => showInfoToast(e, '卖盘压力', '寄售供给 = 当前寄售挂单数，用于衡量卖盘压力（单位：张）')" @mousemove="(e: MouseEvent) => showInfoToast(e, '卖盘压力', '寄售供给 = 当前寄售挂单数，用于衡量卖盘压力（单位：张）')" @mouseleave="infoToast = null">
              <Icon name="info" :size="16" tone="rgba(255,255,255,0.55)" />
            </span>
          </div>
        </template>
      </DonutChart>

      <DonutChart
        :slices="volaDonut.slices"
        center-label="4系列波动均值"
        :center-value="formatPercent(volaDonut.avg, 1)"
        layout="stack"
        :active-index="activeVolaIndex"
        @active-index-change="(idx) => (activeVolaIndex = idx)"
      >
        <template #title>
          <div class="titleWithTip">
            <span>价格波动监控</span>
            <span class="tip" aria-label="提示" @mouseenter="(e: MouseEvent) => showInfoToast(e, '24h 绝对值', '取 24 小时涨跌幅的绝对值（单位：%）')" @mousemove="(e: MouseEvent) => showInfoToast(e, '24h 绝对值', '取 24 小时涨跌幅的绝对值（单位：%）')" @mouseleave="infoToast = null">
              <Icon name="info" :size="16" tone="rgba(255,255,255,0.55)" />
            </span>
          </div>
        </template>
      </DonutChart>
    </section>

    <div class="card">
      <div class="card__head">
        <div class="card__title">交易明细</div>
        <div class="card__sub">求购委托 / 寄售 / 成交流水，支持搜索、筛选与详情查看</div>
      </div>

      <Tabs :items="tradeTabs" :value="tab" @change="(k) => (tab = k as any)" />

      <div class="toolbar toolbar--inner">
        <div class="toolbar__left">
          <div class="inputWrap">
            <Icon name="search" :size="16" />
            <input v-model="tradeQ" class="input input--inline" placeholder="搜索订单ID / 用户ID / 藏品 / 策略名" />
          </div>
          <div class="selectWrap">
            <Icon name="filter" :size="16" />
            <select v-model="tradeStatus" class="select">
              <option v-for="s in statusOptions" :key="s" :value="s">状态：{{ s }}</option>
            </select>
          </div>
          <div class="selectWrap">
            <Icon name="filter" :size="16" />
            <select v-model="aiOnly" class="select">
              <option value="全部">AI筛选：全部</option>
              <option value="AI触发">AI触发</option>
              <option value="非AI">非AI触发</option>
            </select>
          </div>
        </div>
        <div class="toolbar__right">
          <span class="muted">点击行查看详情</span>
        </div>
      </div>

      <DataTable
        v-if="tab === 'buy'"
        dense
        :columns="buyColumns"
        :rows="filteredBuy"
        :row-key="(r) => r.orderId"
        :on-row-click="(r) => (tradeDetail = { title: `求购委托详情 · ${r.orderId}`, data: r })"
      />
      <DataTable
        v-else-if="tab === 'list'"
        dense
        :columns="listColumns"
        :rows="filteredList"
        :row-key="(r) => r.listingId"
        :on-row-click="(r) => (tradeDetail = { title: `寄售详情 · ${r.listingId}`, data: r })"
      />
      <DataTable
        v-else
        dense
        :columns="tradeColumns"
        :rows="filteredTrade"
        :row-key="(r) => r.tradeId"
        :on-row-click="(r) => (tradeDetail = { title: `成交详情 · ${r.tradeId}`, data: r })"
      />
    </div>

    <DetailModal
      :open="Boolean(selectedSeries)"
      :title="selectedSeries ? `系列概览 · ${selectedSeries}` : ''"
      subtitle="仅展示概览（状态分布 + 盘口摘要），不展示藏品ID明细"
      :width="920"
      @close="selectedSeries = null"
    >
      <div v-if="selectedSeriesRow" class="modalGrid">
        <DonutChart
          :slices="selectedSeriesDonutSlices"
          center-label="总藏品数"
          :center-value="`${formatNumber(selectedSeriesRow.productCount)}张`"
          :center-sub-value="`风险 ${selectedSeriesRow.risk} · 买盘 ${selectedSeriesRow.bidStatus}`"
          count-unit="张"
          layout="side"
          :active-index="activeSeriesStatusIndex"
          @active-index-change="(idx) => (activeSeriesStatusIndex = idx)"
        >
          <template #title>状态分布</template>
        </DonutChart>

        <div class="card card--soft">
          <div class="card__head">
            <div class="card__title">盘口摘要</div>
            <div class="card__sub">系列级聚合（均值/极值），用于快速判断是否需要进一步排查</div>
          </div>
          <div class="kvGrid">
            <div class="kvItem">
              <div class="kvItem__k">最新成交价(均)</div>
              <div class="kvItem__v mono">{{ formatCny(selectedSeriesRow.avgLastPriceCny) }}</div>
            </div>
            <div class="kvItem">
              <div class="kvItem__k">最低寄售价(盘口)</div>
              <div class="kvItem__v mono">{{ formatCny(selectedSeriesRow.minBestAskCny) }}</div>
            </div>
            <div class="kvItem">
              <div class="kvItem__k">买盘状态</div>
              <div class="kvItem__v">
                <StatusBadge
                  :label="selectedSeriesRow.bidStatus"
                  :tone="selectedSeriesRow.bidStatus === '强势' ? 'green' : selectedSeriesRow.bidStatus === '疲弱' ? 'orange' : 'neutral'"
                  size="sm"
                />
              </div>
            </div>
            <div class="kvItem">
              <div class="kvItem__k">风险</div>
              <div class="kvItem__v">
                <StatusBadge :label="selectedSeriesRow.risk" :tone="riskTone(selectedSeriesRow.risk)" size="sm" />
              </div>
            </div>
            <div class="kvItem">
              <div class="kvItem__k">更新时间</div>
              <div class="kvItem__v mono muted">{{ selectedSeriesRow.updatedAt }}</div>
            </div>
          </div>
        </div>
      </div>
    </DetailModal>

    <DetailModal :open="Boolean(tradeDetail)" :title="tradeDetail?.title ?? ''" subtitle="详情弹窗（完整信息）" :width="820" @close="tradeDetail = null">
      <pre class="pre">{{ tradeDetailPretty }}</pre>
    </DetailModal>

    <div
      v-if="infoToast"
      class="barlistToast"
      :class="infoToast.placeBelow ? 'barlistToast--below' : ''"
      role="tooltip"
      :aria-label="infoToast.title"
      :style="{ left: `${infoToast.x}px`, top: `${infoToast.y}px` }"
    >
      <div class="barlistToast__value">{{ infoToast.title }}</div>
      <div class="barlistToast__hint">{{ infoToast.hint }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, h, inject, ref } from 'vue'
import DataTable, { type Column } from '../components/DataTable.vue'
import DetailModal from '../components/DetailModal.vue'
import Icon from '../components/Icon.vue'
import StatusBadge from '../components/StatusBadge.vue'
import Tabs from '../components/Tabs.vue'
import DonutChart from '../components/charts/DonutChart.vue'
import { dashboardRangeKey } from '../app/keys'
import { buyOrders, collectionPool, listings, strategies as strategyPushRecords, trades } from '../mock/data'
import type { BuyOrderRow, CollectionPoolRow, DashboardRange, ListingRow, RiskLevel, TradeRow } from '../types'
import { clamp, formatCny, formatNumber, formatPercent, toJsonPretty } from '../utils/format'

type TabKey = 'buy' | 'list' | 'trade'

type SeriesOverviewRow = {
  collection: string
  productCount: number
  statusCounts: Record<CollectionPoolRow['currentStatus'], number>
  avgLastPriceCny: number
  minBestAskCny: number
  bidStatus: CollectionPoolRow['bidStatus']
  risk: RiskLevel
  updatedAt: string
  productIds: string[]
}

function riskTone(risk: RiskLevel) {
  if (risk === '严重') return 'red'
  if (risk === '高') return 'orange'
  if (risk === '中') return 'cyan'
  return 'neutral'
}

function statusTone(status: CollectionPoolRow['currentStatus']) {
  if (status === '已成交') return 'green'
  if (status === '寄售中') return 'orange'
  return 'neutral'
}

function displayUserId(id: string) {
  if (id.startsWith('BOT_')) return `U_${id.slice(4)}`
  return id
}

function boolBadge(v: boolean, yes: string, no: string, yesTone: any, noTone: any) {
  return h(StatusBadge, { label: v ? yes : no, tone: v ? yesTone : noTone, size: 'sm' })
}

const rangeRef = inject(dashboardRangeKey)!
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

const selectedSeries = ref<string | null>(null)
const activeSeriesStatusIndex = ref<number | null>(null)
const activeSupplyIndex = ref<number | null>(null)
const activeVolaIndex = ref<number | null>(null)

const tab = ref<TabKey>('buy')
const tradeQ = ref('')
const tradeStatus = ref('全部')
const aiOnly = ref<'全部' | 'AI触发' | '非AI'>('全部')
const tradeDetail = ref<{ title: string; data: unknown } | null>(null)

const productById = computed(() => {
  const map = new Map<string, CollectionPoolRow>()
  for (const r of collectionPool) map.set(r.productId, r)
  return map
})

const timeWindow = computed(() => {
  const allTimes: number[] = []
  for (const r of collectionPool) allTimes.push(parseDateTime(r.updatedAt))
  for (const r of buyOrders) allTimes.push(parseDateTime(r.createdAt))
  for (const r of listings) allTimes.push(parseDateTime(r.createdAt))
  for (const r of trades) allTimes.push(parseDateTime(r.time))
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

const windowedCollectionPool = computed(() => {
  const filtered = collectionPool.filter((r) => inWindow(parseDateTime(r.updatedAt)))
  return filtered.length ? filtered : collectionPool
})
const windowedBuyOrders = computed(() => {
  const filtered = buyOrders.filter((r) => inWindow(parseDateTime(r.createdAt)))
  return filtered.length ? filtered : buyOrders
})
const windowedListings = computed(() => {
  const filtered = listings.filter((r) => inWindow(parseDateTime(r.createdAt)))
  return filtered.length ? filtered : listings
})
const windowedTrades = computed(() => {
  const filtered = trades.filter((r) => inWindow(parseDateTime(r.time)))
  return filtered.length ? filtered : trades
})

const strategyPackNameByStrategyId = computed(() => {
  const map = new Map<string, string>()
  for (const r of strategyPushRecords) {
    map.set(r.strategyId, r.strategyName)
    if (r.strategyId.startsWith('PUSH_')) map.set(`Strategy_${r.strategyId.slice(5)}`, r.strategyName)
  }
  return map
})

const seriesRows = computed<SeriesOverviewRow[]>(() => {
  const riskRank: Record<RiskLevel, number> = { 低: 1, 中: 2, 高: 3, 严重: 4 }
  const byCollection = new Map<string, CollectionPoolRow[]>()
  for (const r of windowedCollectionPool.value) {
    const arr = byCollection.get(r.collection) ?? []
    arr.push(r)
    byCollection.set(r.collection, arr)
  }

  const rows: SeriesOverviewRow[] = []
  for (const [collection, arr] of byCollection.entries()) {
    const statusCounts: Record<CollectionPoolRow['currentStatus'], number> = { 未挂单: 0, 寄售中: 0, 已成交: 0, 已撤销: 0 }
    const bidStatusCounts: Record<CollectionPoolRow['bidStatus'], number> = { 强势: 0, 平稳: 0, 疲弱: 0 }
    let sumLast = 0
    let minAsk = Infinity
    let maxRisk: RiskLevel = '低'
    let updatedAt = ''

    for (const p of arr) {
      statusCounts[p.currentStatus] += 1
      bidStatusCounts[p.bidStatus] += 1
      sumLast += p.lastPriceCny
      if (p.bestAskCny < minAsk) minAsk = p.bestAskCny
      if (riskRank[p.risk] > riskRank[maxRisk]) maxRisk = p.risk
      if (!updatedAt || p.updatedAt > updatedAt) updatedAt = p.updatedAt
    }

    const bidStatus: CollectionPoolRow['bidStatus'] =
      bidStatusCounts['强势'] >= bidStatusCounts['疲弱'] && bidStatusCounts['强势'] >= bidStatusCounts['平稳']
        ? '强势'
        : bidStatusCounts['疲弱'] >= bidStatusCounts['平稳']
          ? '疲弱'
          : '平稳'

    rows.push({
      collection,
      productCount: arr.length,
      statusCounts,
      avgLastPriceCny: sumLast / Math.max(1, arr.length),
      minBestAskCny: Number.isFinite(minAsk) ? minAsk : 0,
      bidStatus,
      risk: maxRisk,
      updatedAt,
      productIds: arr.map((p) => p.productId),
    })
  }

  return rows.sort((a, b) => riskRank[b.risk] - riskRank[a.risk] || b.productCount - a.productCount || b.updatedAt.localeCompare(a.updatedAt))
})

const seriesColumns = computed<Column<SeriesOverviewRow>[]>(() => {
  const statusOrder: CollectionPoolRow['currentStatus'][] = ['寄售中', '已成交', '已撤销', '未挂单']
  return [
    { key: 'collection', title: '藏品系列', width: 140, render: (r: SeriesOverviewRow) => h('span', { class: 'strong' }, r.collection) },
    { key: 'cnt', title: '藏品数', width: 80, align: 'right', render: (r: SeriesOverviewRow) => h('span', { class: 'mono' }, r.productCount.toLocaleString('zh-CN')) },
    {
      key: 'dist',
      title: '状态分布',
      width: '1.2fr',
      render: (r: SeriesOverviewRow) =>
        h(
          'div',
          { class: 'row', style: { flexWrap: 'wrap', gap: '6px', justifyContent: 'flex-start' } },
          statusOrder
            .map((s) => ({ s, n: r.statusCounts[s] }))
            .filter((x) => x.n > 0)
            .map((x) => h(StatusBadge, { key: x.s, label: `${x.s} ${x.n}`, tone: statusTone(x.s), size: 'sm' }))
        ),
    },
    { key: 'last', title: '最新成交价(均)', width: 120, align: 'right', render: (r: SeriesOverviewRow) => h('span', { class: 'mono' }, formatCny(r.avgLastPriceCny)) },
    { key: 'ask', title: '最低寄售价(盘口)', width: 140, align: 'right', render: (r: SeriesOverviewRow) => h('span', { class: 'mono' }, formatCny(r.minBestAskCny)) },
    {
      key: 'bidStatus',
      title: '买盘状态',
      width: 90,
      align: 'center',
      render: (r: SeriesOverviewRow) =>
        h(StatusBadge, {
          label: r.bidStatus,
          tone: r.bidStatus === '强势' ? 'green' : r.bidStatus === '疲弱' ? 'orange' : 'neutral',
          size: 'sm',
        }),
    },
    { key: 'updatedAt', title: '更新时间', width: 200, render: (r: SeriesOverviewRow) => h('span', { class: 'mono muted' }, r.updatedAt) },
  ]
})

const piePalette = ['#60A5FA', '#34D399', '#A78BFA', '#FBBF24', '#22D3EE', '#C4B5FD']

const supplyDonut = computed(() => {
  const inRange = windowedListings.value.filter((r) => r.status === '寄售中')
  const byCol = new Map<string, ListingRow[]>()
  for (const r of inRange) {
    const arr = byCol.get(r.collection) ?? []
    arr.push(r)
    byCol.set(r.collection, arr)
  }
  const items = Array.from(byCol.entries()).map(([collection, arr]) => {
    const prices = arr.map((x) => x.priceCny)
    const bestAskCny = prices.length ? Math.min(...prices) : 0
    const avgAskCny = prices.length ? prices.reduce((s, v) => s + v, 0) / prices.length : 0
    const askCount = arr.length
    const pressure = askCount >= 3 ? '高' : askCount >= 2 ? '中' : '低'
    return { collection, askCount, bestAskCny, avgAskCny, pressure }
  })
  const values = items.map((x) => x.askCount)
  const total = values.reduce((s, v) => s + v, 0)
  const denom = total || 1
  const slices = items.map((x, idx) => ({
    name: x.collection,
    count: x.askCount,
    percent: x.askCount / denom,
    color: piePalette[idx % piePalette.length],
    valueText: `${x.collection} · 供给 ${formatNumber(x.askCount)}张`,
    hint: `最低寄售 ${formatCny(x.bestAskCny)} / 平均 ${formatCny(x.avgAskCny)} / 压力 ${x.pressure}`,
  }))
  return { total, slices }
})

const volaDonut = computed(() => {
  const inRange = windowedTrades.value
  const byCol = new Map<string, TradeRow[]>()
  for (const r of inRange) {
    const arr = byCol.get(r.collection) ?? []
    arr.push(r)
    byCol.set(r.collection, arr)
  }
  const items = Array.from(byCol.entries()).map(([collection, arr]) => {
    const sorted = [...arr].sort((a, b) => parseDateTime(a.time) - parseDateTime(b.time))
    const first = sorted[0]
    const last = sorted[sorted.length - 1]
    const base = first?.priceCny ?? 0
    const delta = (last?.priceCny ?? 0) - base
    const changePct = base > 0 ? (delta / base) * 100 : 0
    const v = Math.abs(changePct)
    return { collection, v, firstPrice: first?.priceCny ?? 0, lastPrice: last?.priceCny ?? 0, trades: arr.length }
  })
  const values = items.map((x) => x.v)
  const total = values.reduce((s, v) => s + v, 0) || 1
  const avg = values.reduce((s, v) => s + v, 0) / Math.max(1, values.length)
  const slices = items.map((x, idx) => ({
    name: x.collection,
    count: x.v,
    percent: x.v / total,
    color: piePalette[idx % piePalette.length],
    valueText: `${x.collection} · 波动 ${formatPercent(x.v, 1)}`,
    hint: `${formatCny(x.firstPrice)} → ${formatCny(x.lastPrice)} / 成交 ${formatNumber(x.trades)}笔`,
  }))
  return { avg, slices }
})

const tradeTabs = computed(() => [
  { key: 'buy', label: '求购委托明细', badge: String(windowedBuyOrders.value.length) },
  { key: 'list', label: '寄售明细', badge: String(windowedListings.value.length) },
  { key: 'trade', label: '成交明细', badge: String(windowedTrades.value.length) },
])

const tradeKeyword = computed(() => tradeQ.value.trim())

const filteredBuy = computed(() => {
  return windowedBuyOrders.value.filter((r) => {
    if (tradeStatus.value !== '全部' && r.status !== tradeStatus.value) return false
    if (aiOnly.value === 'AI触发' && !r.aiTriggered) return false
    if (aiOnly.value === '非AI' && r.aiTriggered) return false
    if (!tradeKeyword.value) return true
    const strategyName = r.strategyId ? strategyPackNameByStrategyId.value.get(r.strategyId) ?? '' : ''
    return (
      r.orderId.includes(tradeKeyword.value) ||
      r.buyerUserId.includes(tradeKeyword.value) ||
      r.collection.includes(tradeKeyword.value) ||
      r.productId.includes(tradeKeyword.value) ||
      (r.strategyId?.includes(tradeKeyword.value) ?? false) ||
      strategyName.includes(tradeKeyword.value)
    )
  })
})

const filteredList = computed(() => {
  return windowedListings.value.filter((r) => {
    if (tradeStatus.value !== '全部' && r.status !== tradeStatus.value) return false
    if (aiOnly.value === 'AI触发' && !r.aiTriggered) return false
    if (aiOnly.value === '非AI' && r.aiTriggered) return false
    if (!tradeKeyword.value) return true
    const strategyName = r.strategyId ? strategyPackNameByStrategyId.value.get(r.strategyId) ?? '' : ''
    return (
      r.listingId.includes(tradeKeyword.value) ||
      r.sellerUserId.includes(tradeKeyword.value) ||
      (r.buyerUserId?.includes(tradeKeyword.value) ?? false) ||
      r.collection.includes(tradeKeyword.value) ||
      r.productId.includes(tradeKeyword.value) ||
      (r.strategyId?.includes(tradeKeyword.value) ?? false) ||
      strategyName.includes(tradeKeyword.value)
    )
  })
})

const filteredTrade = computed(() => {
  return windowedTrades.value.filter((r) => {
    if (aiOnly.value === 'AI触发' && !r.aiMediated) return false
    if (aiOnly.value === '非AI' && r.aiMediated) return false
    if (!tradeKeyword.value) return true
    const buyerStrategyName = r.buyerStrategyId ? strategyPackNameByStrategyId.value.get(r.buyerStrategyId) ?? '' : ''
    const sellerStrategyName = r.sellerStrategyId ? strategyPackNameByStrategyId.value.get(r.sellerStrategyId) ?? '' : ''
    return (
      r.tradeId.includes(tradeKeyword.value) ||
      r.buyerUserId.includes(tradeKeyword.value) ||
      r.sellerUserId.includes(tradeKeyword.value) ||
      r.collection.includes(tradeKeyword.value) ||
      r.productId.includes(tradeKeyword.value) ||
      (r.buyerStrategyId?.includes(tradeKeyword.value) ?? false) ||
      (r.sellerStrategyId?.includes(tradeKeyword.value) ?? false) ||
      buyerStrategyName.includes(tradeKeyword.value) ||
      sellerStrategyName.includes(tradeKeyword.value)
    )
  })
})

const statusOptions = computed(() => {
  if (tab.value === 'buy') return ['全部', '待成交', '已成交', '已撤销']
  if (tab.value === 'list') return ['全部', '寄售中', '已成交', '已撤销']
  return ['全部']
})

const selectedSeriesRow = computed(() => {
  if (!selectedSeries.value) return null
  return seriesRows.value.find((r) => r.collection === selectedSeries.value) ?? null
})

const selectedSeriesDonutSlices = computed(() => {
  const row = selectedSeriesRow.value
  if (!row) return []
  const total = Math.max(1, row.productCount)
  const statusColor: Record<CollectionPoolRow['currentStatus'], string> = {
    寄售中: 'var(--warn)',
    已成交: 'var(--accent)',
    已撤销: 'rgba(255,255,255,0.35)',
    未挂单: 'rgba(255,255,255,0.18)',
  }
  const order: CollectionPoolRow['currentStatus'][] = ['寄售中', '已成交', '已撤销', '未挂单']
  return order
    .map((s) => {
      const count = row.statusCounts[s] ?? 0
      return { name: s, count, percent: count / total, color: statusColor[s] }
    })
    .filter((it) => it.count > 0)
})

const buyColumns = computed<Column<BuyOrderRow>[]>(() => [
  { key: 'id', title: '委托ID', width: 120, render: (r: BuyOrderRow) => h('span', { class: 'mono strong' }, r.orderId) },
  { key: 'col', title: '藏品系列', width: 120, render: (r: BuyOrderRow) => r.collection },
  {
    key: 'mAsk',
    title: '最低寄售价',
    width: 110,
    align: 'right',
    render: (r: BuyOrderRow) => {
      const p = productById.value.get(r.productId) ?? null
      return h('span', { class: 'mono' }, p ? formatCny(p.bestAskCny) : '-')
    },
  },
  { key: 'buyer', title: '买方用户ID', width: 120, render: (r: BuyOrderRow) => h('span', { class: 'mono' }, displayUserId(r.buyerUserId)) },
  { key: 'price', title: '委托价格', width: 110, align: 'right', render: (r: BuyOrderRow) => h('span', { class: 'mono' }, formatCny(r.priceCny)) },
  {
    key: 'status',
    title: '状态',
    width: 96,
    align: 'center',
    render: (r: BuyOrderRow) =>
      h(StatusBadge, { label: r.status, tone: r.status === '已成交' ? 'green' : r.status === '已撤销' ? 'neutral' : 'cyan', size: 'sm' }),
  },
  { key: 'seller', title: '成交卖方', width: 120, render: (r: BuyOrderRow) => h('span', { class: 'mono' }, r.filledSeller ? displayUserId(r.filledSeller) : '-') },
  { key: 'created', title: '创建时间', width: 170, render: (r: BuyOrderRow) => h('span', { class: 'mono muted' }, r.createdAt) },
  { key: 'filled', title: '成交时间', width: 170, render: (r: BuyOrderRow) => h('span', { class: 'mono muted' }, r.filledAt ?? '-') },
  { key: 'ai', title: 'AI触发', width: 90, align: 'center', render: (r: BuyOrderRow) => boolBadge(r.aiTriggered, 'AI', '非AI', 'green', 'neutral') },
  {
    key: 'sid',
    title: '策略',
    width: 140,
    render: (r: BuyOrderRow) => {
      const name = r.strategyId ? (strategyPackNameByStrategyId.value.get(r.strategyId) ?? '-') : '-'
      return h('span', { class: name === '-' ? 'muted' : 'strong' }, name)
    },
  },
])

const listColumns = computed<Column<ListingRow>[]>(() => [
  { key: 'id', title: '寄售ID', width: 120, render: (r: ListingRow) => h('span', { class: 'mono strong' }, r.listingId) },
  { key: 'col', title: '藏品系列', width: 120, render: (r: ListingRow) => r.collection },
  { key: 'seller', title: '卖方用户ID', width: 120, render: (r: ListingRow) => h('span', { class: 'mono' }, displayUserId(r.sellerUserId)) },
  { key: 'price', title: '寄售价格', width: 110, align: 'right', render: (r: ListingRow) => h('span', { class: 'mono' }, formatCny(r.priceCny)) },
  {
    key: 'status',
    title: '状态',
    width: 96,
    align: 'center',
    render: (r: ListingRow) =>
      h(StatusBadge, { label: r.status, tone: r.status === '已成交' ? 'green' : r.status === '已撤销' ? 'neutral' : 'cyan', size: 'sm' }),
  },
  { key: 'buyer', title: '买方用户ID', width: 120, render: (r: ListingRow) => h('span', { class: 'mono' }, r.buyerUserId ? displayUserId(r.buyerUserId) : '-') },
  { key: 'created', title: '创建时间', width: 170, render: (r: ListingRow) => h('span', { class: 'mono muted' }, r.createdAt) },
  { key: 'filled', title: '成交时间', width: 170, render: (r: ListingRow) => h('span', { class: 'mono muted' }, r.filledAt ?? '-') },
  { key: 'ai', title: 'AI触发', width: 90, align: 'center', render: (r: ListingRow) => boolBadge(r.aiTriggered, 'AI', '非AI', 'green', 'neutral') },
  {
    key: 'sid',
    title: '策略',
    width: 140,
    render: (r: ListingRow) => {
      const name = r.strategyId ? (strategyPackNameByStrategyId.value.get(r.strategyId) ?? '-') : '-'
      return h('span', { class: name === '-' ? 'muted' : 'strong' }, name)
    },
  },
])

const tradeColumns = computed<Column<TradeRow>[]>(() => [
  { key: 'id', title: '成交订单ID', width: 120, render: (r: TradeRow) => h('span', { class: 'mono strong' }, r.tradeId) },
  { key: 'time', title: '成交时间', width: 170, render: (r: TradeRow) => h('span', { class: 'mono muted' }, r.time) },
  { key: 'col', title: '藏品系列', width: 120, render: (r: TradeRow) => r.collection },
  { key: 'buyer', title: '买方用户ID', width: 120, render: (r: TradeRow) => h('span', { class: 'mono' }, displayUserId(r.buyerUserId)) },
  { key: 'seller', title: '卖方用户ID', width: 120, render: (r: TradeRow) => h('span', { class: 'mono' }, displayUserId(r.sellerUserId)) },
  { key: 'price', title: '成交价格', width: 110, align: 'right', render: (r: TradeRow) => h('span', { class: 'mono' }, formatCny(r.priceCny)) },
  { key: 'amount', title: '成交金额', width: 120, align: 'right', render: (r: TradeRow) => h('span', { class: 'mono strong' }, formatCny(r.amountCny)) },
  {
    key: 'bSid',
    title: '买方策略',
    width: 140,
    render: (r: TradeRow) => {
      const name = r.buyerStrategyId ? (strategyPackNameByStrategyId.value.get(r.buyerStrategyId) ?? '-') : '-'
      return h('span', { class: name === '-' ? 'muted' : 'strong' }, name)
    },
  },
  {
    key: 'sSid',
    title: '卖方策略',
    width: 140,
    render: (r: TradeRow) => {
      const name = r.sellerStrategyId ? (strategyPackNameByStrategyId.value.get(r.sellerStrategyId) ?? '-') : '-'
      return h('span', { class: name === '-' ? 'muted' : 'strong' }, name)
    },
  },
  { key: 'ai', title: '是否AI促成', width: 110, align: 'center', render: (r: TradeRow) => boolBadge(r.aiMediated, 'AI促成', '非AI', 'green', 'neutral') },
])

const tradeDetailPretty = computed(() => {
  const d = tradeDetail.value?.data
  if (!d) return toJsonPretty({})
  const { buyerIsBot: _buyerIsBot, sellerIsBot: _sellerIsBot, ...rest } = d as any
  return toJsonPretty(rest)
})

type InfoToast = { title: string; hint: string; x: number; y: number; placeBelow: boolean }
const infoToast = ref<InfoToast | null>(null)
function showInfoToast(e: MouseEvent, title: string, hint: string) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const placeBelow = rect.top < 120
  const x = clamp(rect.left, 12, window.innerWidth - 392)
  const y = placeBelow ? rect.bottom + 10 : rect.top - 10
  infoToast.value = { title, hint, x, y, placeBelow }
}
</script>
