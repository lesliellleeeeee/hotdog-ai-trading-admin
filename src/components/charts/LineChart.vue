<template>
  <div class="chart-card">
    <div class="chart-card__head">
      <div class="chart-card__headLeft">
        <div class="chart-card__title">成交趋势</div>
        <div v-if="$slots.headerLeft" class="chart-card__tools">
          <slot name="headerLeft" />
        </div>
      </div>
      <div class="chart-card__legend">
        <span class="legendItem">
          <span class="legendDot" :style="{ background: 'var(--accent)' }" />
          {{ y1Label }}
        </span>
        <span class="legendItem">
          <span class="legendDot" :style="{ background: 'var(--ai)' }" />
          {{ y2Label }}
        </span>
        <span class="legendHint">{{ legendHint }}</span>
      </div>
    </div>

    <div class="chart-card__body">
      <svg ref="svgRef" :viewBox="`0 0 ${width} ${height}`" class="chart-svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gradY1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(209,255,85,0.35)" />
            <stop offset="100%" stop-color="rgba(209,255,85,0.02)" />
          </linearGradient>
          <linearGradient id="gradY2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(0,224,255,0.28)" />
            <stop offset="100%" stop-color="rgba(0,224,255,0.02)" />
          </linearGradient>
          <filter id="glowAccent" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="rgba(209,255,85,0.55)" />
          </filter>
          <filter id="glowAi" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="rgba(0,224,255,0.55)" />
          </filter>
        </defs>

        <g v-for="t in yTicks" :key="t.y">
          <line :x1="padding.l" :y1="t.y" :x2="width - padding.r" :y2="t.y" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
          <text :x="padding.l - 10" :y="t.y + 4" text-anchor="end" font-size="12" fill="rgba(255,255,255,0.55)">
            {{ formatNumber(t.value) }}
          </text>
        </g>

        <text
          v-for="(d, i) in data"
          v-show="xLabelIndices.has(i)"
          :key="i"
          :x="toX(i)"
          :y="height - 10"
          text-anchor="middle"
          font-size="12"
          fill="rgba(255,255,255,0.55)"
        >
          {{ d.xLabel }}
        </text>

        <polyline :points="y1Path" fill="none" stroke="var(--accent)" stroke-width="2.2" />
        <polyline :points="`${y1Path} ${width - padding.r},${height - padding.b} ${padding.l},${height - padding.b}`" fill="url(#gradY1)" stroke="none" opacity="0.9" />

        <template v-if="hasY2">
          <polyline :points="y2Path" fill="none" stroke="var(--ai)" stroke-width="2.2" opacity="0.95" />
          <polyline
            :points="`${y2Path} ${width - padding.r},${height - padding.b} ${padding.l},${height - padding.b}`"
            fill="url(#gradY2)"
            stroke="none"
            opacity="0.55"
          />
        </template>

        <rect
          :x="padding.l"
          :y="padding.t"
          :width="innerW"
          :height="innerH"
          fill="transparent"
          @mousemove="handleMove"
          @mouseleave="clearHover"
        />

        <g v-if="activePoint && activeX != null">
          <line :x1="activeX" :y1="padding.t" :x2="activeX" :y2="height - padding.b" stroke="rgba(255,255,255,0.18)" stroke-width="1" />
          <circle :cx="activeX" :cy="toY1(activePoint.y1)" r="5.5" fill="var(--accent)" filter="url(#glowAccent)" />
          <circle :cx="activeX" :cy="toY1(activePoint.y1)" r="2.6" fill="rgba(9,9,11,0.85)" />
          <template v-if="hasY2">
            <circle :cx="activeX" :cy="toY2(activePoint.y2 ?? 0)" r="5.5" fill="var(--ai)" filter="url(#glowAi)" />
            <circle :cx="activeX" :cy="toY2(activePoint.y2 ?? 0)" r="2.6" fill="rgba(9,9,11,0.85)" />
          </template>
        </g>
      </svg>

      <div v-if="activePoint && tooltipStyle" class="chartTooltip" :style="tooltipStyle">
        <div class="chartTooltip__title">{{ activePoint.xTooltipLabel ?? activePoint.xLabel }}</div>
        <div class="chartTooltip__row">
          <span class="chartTooltip__dot chartTooltip__dot--accent" />
          <span class="chartTooltip__label">成交金额</span>
          <span class="chartTooltip__value">{{ formatCny(activePoint.y1) }}</span>
        </div>
        <div class="chartTooltip__row">
          <span class="chartTooltip__dot chartTooltip__dot--ai" />
          <span class="chartTooltip__label">成交笔数</span>
          <span class="chartTooltip__value">{{ formatNumber(activePoint.y2 ?? 0) }} 笔</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { clamp, formatCny, formatNumber } from '../../utils/format'

export interface LinePoint {
  xLabel: string
  xTooltipLabel?: string
  y1: number
  y2?: number
}

const props = withDefaults(
  defineProps<{
    data: LinePoint[]
    height?: number
    y1Label?: string
    y2Label?: string
  }>(),
  { height: 240, y1Label: '成交金额', y2Label: '成交笔数' }
)

const width = 920
const padding = { l: 74, r: 18, t: 14, b: 34 }
const innerW = width - padding.l - padding.r
const innerH = computed(() => props.height - padding.t - padding.b)

const svgRef = ref<SVGSVGElement | null>(null)
const activeIndex = ref<number | null>(null)
const pointer = ref<{ x: number; y: number } | null>(null)

const y1Values = computed(() => props.data.map((d) => d.y1))
const y2Values = computed(() => props.data.map((d) => d.y2 ?? 0))
const yMax = computed(() => Math.max(1, ...y1Values.value))
const y2Max = computed(() => Math.max(1, ...y2Values.value))

const xStep = computed(() => (props.data.length <= 1 ? innerW : innerW / (props.data.length - 1)))

function toX(i: number) {
  return padding.l + i * xStep.value
}
function toY1(v: number) {
  return padding.t + innerH.value * (1 - clamp(v / yMax.value, 0, 1))
}
function toY2(v: number) {
  return padding.t + innerH.value * (1 - clamp(v / y2Max.value, 0, 1))
}

const y1Path = computed(() => props.data.map((d, i) => `${toX(i)},${toY1(d.y1)}`).join(' '))
const y2Path = computed(() => (props.data.some((d) => typeof d.y2 === 'number') ? props.data.map((d, i) => `${toX(i)},${toY2(d.y2 ?? 0)}`).join(' ') : ''))
const hasY2 = computed(() => Boolean(y2Path.value))

const xLabelIndices = computed(() => {
  const n = props.data.length
  const set = new Set<number>()
  if (n <= 0) return set
  let step = 1
  if (n >= 11 && n <= 20) step = 2
  if (n > 20) {
    const desired = 7
    step = Math.max(1, Math.ceil((n - 1) / (desired - 1)))
  }
  for (let i = 0; i < n; i += step) set.add(i)
  set.add(n - 1)
  set.add(0)
  return set
})

const ticks = 4
const yTicks = computed(() => {
  return Array.from({ length: ticks + 1 }).map((_, idx) => {
    const t = idx / ticks
    const y = padding.t + innerH.value * t
    const value = Math.round((1 - t) * yMax.value)
    return { y, value }
  })
})

const legendHint = computed(() => {
  const last = props.data[props.data.length - 1]
  return last ? `最新：${last.xLabel} / ${formatNumber(last.y1)} / ${formatNumber(last.y2 ?? 0)}` : '最新：--'
})

const activePoint = computed(() => (activeIndex.value == null ? null : props.data[activeIndex.value] ?? null))
const activeX = computed(() => (activeIndex.value == null ? null : toX(activeIndex.value)))

const tooltipStyle = computed(() => {
  if (!pointer.value || !svgRef.value) return null
  const rect = svgRef.value.getBoundingClientRect()
  const w = rect.width
  const h = rect.height
  const tooltipW = 220
  const tooltipH = 86
  const offset = 12

  let left = pointer.value.x + offset
  let top = pointer.value.y - tooltipH - offset
  if (left + tooltipW > w) left = pointer.value.x - tooltipW - offset
  if (top < 0) top = pointer.value.y + offset
  left = clamp(left, 0, Math.max(0, w - tooltipW))
  top = clamp(top, 0, Math.max(0, h - tooltipH))
  return { left: `${left}px`, top: `${top}px` }
})

function clearHover() {
  activeIndex.value = null
  pointer.value = null
}

function handleMove(e: MouseEvent) {
  if (!svgRef.value) return
  if (props.data.length <= 0) return
  const rect = svgRef.value.getBoundingClientRect()
  const localX = e.clientX - rect.left
  const localY = e.clientY - rect.top
  const svgX = (localX / rect.width) * width
  const xInPlot = clamp(svgX, padding.l, width - padding.r)
  const rawIdx = xStep.value <= 0 ? 0 : Math.round((xInPlot - padding.l) / xStep.value)
  const idx = clamp(rawIdx, 0, props.data.length - 1)
  activeIndex.value = idx
  pointer.value = { x: localX, y: localY }
}

const data = computed(() => props.data)
const y1Label = computed(() => props.y1Label)
const y2Label = computed(() => props.y2Label)
const height = computed(() => props.height)
</script>
