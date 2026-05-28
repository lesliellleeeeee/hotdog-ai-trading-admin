<template>
  <div class="page">
    <section class="grid6 dashboardMetricsGrid">
      <StatCard
        v-for="m in metrics"
        :key="m.key"
        :name="m.name"
        :value="m.value"
        :delta="m.delta"
        :sub-text="m.subText"
        :description="m.description"
        :tone="m.tone"
        :icon="m.icon"
      />
    </section>

    <div class="dashboardMeta">
      <div class="dashboardMeta__right">
        <StatusBadge :label="dashboardData.label" tone="neutral" size="sm" />
        <StatusBadge
          :label="dashboardData.strategyPushSummary.marketStatus"
          :tone="dashboardData.strategyPushSummary.marketStatus === '比赛中' ? 'green' : 'neutral'"
          size="sm"
        />
        <span class="muted">
          AI策略每 {{ dashboardData.strategyPushSummary.pushInterval }} 推送一次 · {{ dashboardData.strategyPushSummary.tradingTime }} · 休市不推送 · 下一轮
          {{ dashboardData.strategyPushSummary.nextPushTime }}
        </span>
      </div>
    </div>

    <section class="dashboardUpperGrid">
      <div class="dashboardLeftStack">
        <LineChart :data="trendData" y1-label="成交金额(CNY)" y2-label="成交笔数">
          <template #headerLeft>
            <button
              v-for="c in ['全部', ...dashboardCollections]"
              :key="c"
              type="button"
              :class="['rangeBtn', trendCollection === c ? 'rangeBtn--active' : '']"
              @click="trendCollection = c"
            >
              {{ c }}
            </button>
          </template>
        </LineChart>

        <div class="card seriesCompare">
          <div class="card__head">
            <div class="card__title">四个系列对比</div>
            <div class="card__sub">对比四个系列的交易人数、交易金额与AI策略执行情况</div>
          </div>
          <div class="seriesCompare__grid">
            <button v-for="(s, idx) in dashboardData.seriesComparison" :key="`${s.seriesName}-${idx}`" type="button" class="seriesCompare__item">
              <div class="seriesCompare__name">
                <span class="seriesCompare__dot" :style="{ background: seriesDotColor(s.seriesName) }" />
                <span class="strong">{{ s.seriesName }}</span>
              </div>
              <div class="seriesCompare__rows">
                <div class="seriesCompare__row">
                  <span class="muted">交易人数</span>
                  <span class="mono strong">{{ formatNumber(s.traderCount) }}人</span>
                </div>
                <div class="seriesCompare__row">
                  <span class="muted">交易金额</span>
                  <span class="mono strong">{{ formatCny(s.tradeAmountCny) }}</span>
                </div>
                <div class="seriesCompare__row">
                  <span class="muted">用户手动操作</span>
                  <span class="mono strong">{{ formatNumber(s.manualUsers) }}人</span>
                </div>
                <div class="seriesCompare__row">
                  <span class="muted">用户执行AI策略</span>
                  <span class="mono strong">{{ formatNumber(s.aiExecutedUsers) }}人</span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <DonutChart
        class-name="aiParticipationCard"
        :slices="donutSlices"
        :center-label="centerLabel"
        :center-value="centerValue"
        :center-sub-value="centerSubValue"
        layout="stack"
        :active-index="activeParticipationIndex"
        @active-index-change="(idx) => (activeParticipationIndex = idx)"
      >
        <template #title>
          <div class="titleWithTip">
            <span>AI策略执行参与度</span>
            <span class="tip" aria-label="提示">
              <Icon name="info" :size="16" tone="rgba(255,255,255,0.55)" />
              <span class="tip__bubble">用户选择执行AI策略的占比</span>
            </span>
          </div>
        </template>
        <template #bottom>
          <div class="participationGrid">
            <div
              class="participationCard"
              :class="activeParticipationIndex === 0 ? 'participationCard--active' : ''"
              @mouseenter="activeParticipationIndex = 0"
              @mouseleave="activeParticipationIndex = null"
            >
              <div class="participationCard__head">
                <span class="legendDot" :style="{ background: 'var(--accent)' }" />
                <span class="participationCard__title">用户执行AI策略</span>
              </div>
              <div class="participationCard__main mono">{{ formatNumber(dashboardData.aiStrategyExecutionParticipation.executedUsers) }}人</div>
              <div class="participationCard__sub">{{ formatPercent(dashboardData.aiStrategyExecutionParticipation.items[0].percent, 1) }}</div>
            </div>

            <div
              class="participationCard"
              :class="activeParticipationIndex === 1 ? 'participationCard--active' : ''"
              @mouseenter="activeParticipationIndex = 1"
              @mouseleave="activeParticipationIndex = null"
            >
              <div class="participationCard__head">
                <span class="legendDot" :style="{ background: 'var(--ai)' }" />
                <span class="participationCard__title">用户手动操作</span>
              </div>
              <div class="participationCard__main mono">{{ formatNumber(dashboardData.aiStrategyExecutionParticipation.manualUsers) }}人</div>
              <div class="participationCard__sub">{{ formatPercent(dashboardData.aiStrategyExecutionParticipation.items[1].percent, 1) }}</div>
            </div>

            <div
              class="participationCard"
              :class="activeParticipationIndex === 2 ? 'participationCard--active' : ''"
              @mouseenter="activeParticipationIndex = 2"
              @mouseleave="activeParticipationIndex = null"
            >
              <div class="participationCard__head">
                <span class="legendDot" :style="{ background: 'var(--warn)' }" />
                <span class="participationCard__title">用户超时未执行</span>
              </div>
              <div class="participationCard__main mono">{{ formatNumber(dashboardData.aiStrategyExecutionParticipation.timeoutUsers) }}人</div>
              <div class="participationCard__sub">{{ formatPercent(dashboardData.aiStrategyExecutionParticipation.items[2].percent, 1) }}</div>
            </div>

            <div class="participationCard">
              <div class="participationCard__head">
                <span class="legendDot" :style="{ background: 'rgba(255,255,255,0.35)' }" />
                <span class="participationCard__title">有效推送说明</span>
              </div>
              <div class="participationCard__desc">
                <div class="participationCard__line">
                  <span class="muted">AI策略有效推送用户数：</span>
                  <span class="mono strong">{{ formatNumber(dashboardData.aiStrategyExecutionParticipation.totalEffectivePushUsers) }}人</span>
                </div>
                <div class="participationCard__rule">{{ dashboardData.aiStrategyExecutionParticipation.timeoutRule }}</div>
              </div>
            </div>
          </div>
        </template>
      </DonutChart>
    </section>

    <section class="grid2 dashboardBottomGrid">
      <div class="card">
        <div class="card__head">
          <div class="card__title">市场热度排行</div>
          <div class="card__sub">热门系列成交额、成交笔数与涨跌幅</div>
        </div>

        <div class="tableWrap">
          <div class="table table--dense" :style="{ minWidth: `${marketTableMinWidth}px` }">
            <div class="table__head" :style="{ gridTemplateColumns: marketGrid }">
              <div class="table__cell table__cell--head align-center" title="排名">排名</div>
              <div class="table__cell table__cell--head align-left" title="藏品系列">藏品系列</div>
              <div class="table__cell table__cell--head align-right" title="成交额">成交额</div>
              <div class="table__cell table__cell--head align-right" title="成交笔数">成交笔数</div>
              <div class="table__cell table__cell--head align-right" title="涨跌幅">涨跌幅</div>
            </div>
            <div v-if="dashboardData.marketHotRank.length === 0" class="table__empty">暂无数据</div>
            <div v-else class="table__body">
              <div v-for="r in dashboardData.marketHotRank" :key="`${r.rank}-${r.collection}`" class="table__row" :style="{ gridTemplateColumns: marketGrid }">
                <div class="table__cell align-center" :title="String(r.rank)"><span class="mono">{{ r.rank }}</span></div>
                <div class="table__cell align-left" :title="r.collection"><span class="strong">{{ r.collection }}</span></div>
                <div class="table__cell align-right" :title="formatCny(r.volumeCny)"><span class="mono">{{ formatCny(r.volumeCny) }}</span></div>
                <div class="table__cell align-right" :title="String(r.trades)"><span class="mono">{{ r.trades.toLocaleString('zh-CN') }}</span></div>
                <div class="table__cell align-right" :title="formatSignedPercent(r.changePct, 1)">
                  <span class="mono" :class="r.changePct >= 0 ? 'text-green' : 'text-red'">{{ formatSignedPercent(r.changePct, 1) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="alertHead">
          <div class="alertHead__title">
            <div class="card__title">异常预警</div>
            <div class="card__sub">仅展示最近4条异常策略</div>
          </div>
          <button class="btn btn-ghost btn-sm alertHead__more" type="button" @click="goAbnormal">更多&gt;</button>
        </div>

        <div class="tableWrap">
          <div class="table table--dense" :style="{ minWidth: `${alertTableMinWidth}px` }">
            <div class="table__head" :style="{ gridTemplateColumns: alertGrid }">
              <div class="table__cell table__cell--head align-left" title="时间">时间</div>
              <div class="table__cell table__cell--head align-left" title="类型">类型</div>
              <div class="table__cell table__cell--head align-left" title="影响">影响</div>
            </div>
            <div v-if="latestAlerts.length === 0" class="table__empty">暂无数据</div>
            <div v-else class="table__body">
              <div v-for="r in latestAlerts" :key="`${r.time}-${r.type}`" class="table__row" :style="{ gridTemplateColumns: alertGrid }">
                <div class="table__cell align-left" :title="r.time"><span class="mono">{{ r.time.slice(5, 16) }}</span></div>
                <div class="table__cell align-left">
                  <StatusBadge :label="shortAlertType(r.type)" tone="purple" size="sm" />
                </div>
                <div class="table__cell align-left" :title="r.target"><span class="muted">{{ r.target }}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { useRouter } from 'vue-router'
import DonutChart from '../components/charts/DonutChart.vue'
import LineChart from '../components/charts/LineChart.vue'
import Icon from '../components/Icon.vue'
import StatCard from '../components/StatCard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import { dashboardRangeKey } from '../app/keys'
import { dashboardCollections, dashboardDataByRange } from '../mock/data'
import { formatCny, formatNumber, formatPercent, formatSignedPercent } from '../utils/format'
import type { AbnormalAlertRow } from '../types'

function shortAlertType(type: AbnormalAlertRow['type']) {
  if (type === 'Prompt解析异常') return 'Prompt异常'
  if (type === '不可执行动作' || type === '不可执行策略') return '不可执行'
  return type
}

const router = useRouter()
const rangeRef = inject(dashboardRangeKey)!

const activeParticipationIndex = ref<number | null>(null)
const trendCollection = ref<string>('全部')

const dashboardData = computed(() => dashboardDataByRange[rangeRef.value])
const metrics = computed(() => dashboardData.value.stats.filter((m) => m.key !== 'aiAvatarBuyUsers'))
const latestAlerts = computed(() => dashboardData.value.alerts.slice(0, 4))

const donutSlices = computed(() => {
  const d = dashboardData.value.aiStrategyExecutionParticipation
  return d.items.map((it) => ({
    name: it.name,
    count: it.count,
    percent: it.percent,
    color:
      it.name === '用户执行AI策略'
        ? 'var(--accent)'
        : it.name === '用户手动操作'
          ? 'var(--ai)'
          : 'var(--warn)',
  }))
})

const trend = computed(() => {
  return dashboardData.value.tradeTrend.map((t) => {
    const raw = t.time
    const tooltipLabel = rangeRef.value === '24h' ? raw : raw.slice(0, 10)
    const axisLabel = rangeRef.value === '24h' ? raw : raw.slice(5, 10)
    return { xLabel: axisLabel, xTooltipLabel: tooltipLabel, y1: t.amountCny, y2: t.trades }
  })
})

const trendData = computed(() => {
  if (trendCollection.value === '全部') return trend.value
  const factors: Record<string, number> = { 金丝猴: 0.32, 扬州鳄: 0.26, 大熊猫: 0.23, 雪豹: 0.19 }
  const f = factors[trendCollection.value] ?? 0.25
  return trend.value.map((p) => ({ ...p, y1: Math.round(p.y1 * f), y2: Math.round((p.y2 ?? 0) * f) }))
})

const activeSlice = computed(() => (activeParticipationIndex.value == null ? null : donutSlices.value[activeParticipationIndex.value]))
const centerLabel = computed(() => (activeSlice.value ? activeSlice.value.name : 'AI策略执行参与度'))
const centerValue = computed(() =>
  activeSlice.value
    ? `${formatNumber(activeSlice.value.count)}人`
    : formatPercent(dashboardData.value.aiStrategyExecutionParticipation.executionRatePct, 1)
)
const centerSubValue = computed(() => (activeSlice.value ? formatPercent(activeSlice.value.percent, 1) : undefined))

function seriesDotColor(seriesName: string) {
  if (seriesName === '金丝猴') return 'var(--accent)'
  if (seriesName === '扬州鳄') return 'var(--ai)'
  if (seriesName === '大熊猫') return 'var(--warn)'
  return 'rgba(255,255,255,0.6)'
}

function goAbnormal() {
  router.push('/ai?tab=abnormal')
}

const marketGrid = '48px 1fr 130px 110px 90px'
const marketTableMinWidth = 560
const alertGrid = '86px 104px 1fr'
const alertTableMinWidth = 560
</script>
