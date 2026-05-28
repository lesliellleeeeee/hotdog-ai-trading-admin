<template>
  <div :class="['chart-card', className ?? '']">
    <div class="chart-card__head">
      <div class="chart-card__title">
        <slot name="title" />
      </div>
    </div>
    <div :class="['donut', layout === 'stack' ? 'donut--stack' : 'donut--side']">
      <svg class="donut__svg" width="220" height="220" viewBox="0 0 220 220" @mouseleave="clearHover">
        <circle :cx="cx" :cy="cy" :r="r" fill="none" stroke="rgba(255,255,255,0.06)" :stroke-width="stroke" />
        <path
          v-for="(it, idx) in arcs"
          :key="`${it.name}-${idx}`"
          :d="describeArc(cx, cy, it.rr, it.start, it.end)"
          fill="none"
          :stroke="it.color"
          :stroke-width="it.sw"
          stroke-linecap="round"
          :class="[
            'donut__slice',
            activeIndex === idx ? 'donut__slice--active' : '',
            activeIndex != null && activeIndex !== idx ? 'donut__slice--dim' : '',
          ]"
          :style="activeIndex === idx ? { filter: `drop-shadow(0 0 10px ${it.color})` } : undefined"
          @mouseenter="(e) => onEnter(idx, e)"
          @mousemove="(e) => onMove(idx, e)"
        />
        <circle :cx="cx" :cy="cy" :r="r - stroke" fill="rgba(10,11,14,0.85)" stroke="rgba(255,255,255,0.08)" />
        <text :x="cx" :y="cy - 6" text-anchor="middle" font-size="12" fill="rgba(255,255,255,0.72)">{{ centerLabel }}</text>
        <text :x="cx" :y="cy + 20" text-anchor="middle" font-size="22" fill="var(--text)" font-weight="800">{{ centerValue }}</text>
        <text v-if="centerSubValue" :x="cx" :y="cy + 42" text-anchor="middle" font-size="12" fill="rgba(255,255,255,0.6)">
          {{ centerSubValue }}
        </text>
      </svg>

      <div v-if="layout === 'side'" class="donut__legend">
        <div v-for="(it, idx) in slices" :key="`${it.name}-${idx}`" class="donut__legendItem">
          <span class="legendDot" :style="{ background: it.color }" />
          <span class="donut__legendName">{{ it.name }}</span>
          <span class="donut__legendCount">{{ formatNumber(it.count) }}{{ countUnit }}</span>
          <span class="donut__legendValue">{{ formatPercent(it.percent, 1) }}</span>
        </div>
        <div v-if="footnote" class="donut__footnote">{{ footnote }}</div>
      </div>

      <div v-if="layout === 'stack'" class="donut__bottom">
        <slot name="bottom" />
      </div>
    </div>

    <teleport to="body">
      <div
        v-if="tooltipVisible"
        class="barlistToast"
        :class="hoverPos?.placeBelow ? 'barlistToast--below' : ''"
        role="tooltip"
        :aria-label="tooltipAria"
        :style="tooltipStyle"
      >
        <div class="barlistToast__value">{{ tooltipValue }}</div>
        <div v-if="tooltipHint" class="barlistToast__hint">{{ tooltipHint }}</div>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { formatNumber, formatPercent } from '../../utils/format'

export interface DonutSlice {
  name: string
  count: number
  percent: number
  color: string
  valueText?: string
  hint?: string
}

const props = withDefaults(
  defineProps<{
    slices: DonutSlice[]
    centerLabel: string
    centerValue: string
    centerSubValue?: string
    footnote?: string
    countUnit?: string
    layout?: 'side' | 'stack'
    activeIndex?: number | null
    className?: string
  }>(),
  { countUnit: '人', layout: 'side', activeIndex: null }
)

const emit = defineEmits<{ (e: 'active-index-change', idx: number | null): void }>()

const cx = 110
const cy = 110
const r = 78
const stroke = 14

type HoverPos = { x: number; y: number; placeBelow: boolean }
const hoverPos = ref<HoverPos | null>(null)

function polarToCartesian(cx0: number, cy0: number, rr: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx0 + rr * Math.cos(angleRad), y: cy0 + rr * Math.sin(angleRad) }
}

function describeArc(cx0: number, cy0: number, rr: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx0, cy0, rr, endAngle)
  const end = polarToCartesian(cx0, cy0, rr, startAngle)
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${start.x} ${start.y} A ${rr} ${rr} 0 ${largeArc} 0 ${end.x} ${end.y}`
}

const total = computed(() => props.slices.reduce((s, it) => s + it.count, 0) || 1)
const arcs = computed(() => {
  let cursor = 0
  return props.slices.map((it, idx) => {
    const start = (cursor / total.value) * 360
    cursor += it.count
    const end = (cursor / total.value) * 360
    const isActive = props.activeIndex === idx
    const rr = isActive ? r + 3 : r
    const sw = isActive ? stroke + 2 : stroke
    return { ...it, start, end, rr, sw }
  })
})

function clearHover() {
  emit('active-index-change', null)
  hoverPos.value = null
}

function onEnter(idx: number, e: MouseEvent) {
  emit('active-index-change', idx)
  const placeBelow = e.clientY < 140
  hoverPos.value = { x: e.clientX, y: e.clientY, placeBelow }
}

function onMove(idx: number, e: MouseEvent) {
  emit('active-index-change', idx)
  const placeBelow = e.clientY < 140
  hoverPos.value = { x: e.clientX, y: e.clientY, placeBelow }
}

const tooltipVisible = computed(() => hoverPos.value != null && props.activeIndex != null && props.slices[props.activeIndex] != null)
const tooltipSlice = computed(() => (props.activeIndex == null ? null : props.slices[props.activeIndex] ?? null))
const tooltipValue = computed(() => {
  const s = tooltipSlice.value
  if (!s) return ''
  return s.valueText ?? `${formatNumber(s.count)}${props.countUnit}`
})
const tooltipHint = computed(() => tooltipSlice.value?.hint ?? '')
const tooltipAria = computed(() => {
  const s = tooltipSlice.value
  if (!s) return ''
  return `${s.name} ${tooltipValue.value}`
})
const tooltipStyle = computed(() => {
  if (!hoverPos.value) return {}
  const x = Math.max(12, Math.min(hoverPos.value.x + 12, window.innerWidth - 392))
  const y = hoverPos.value.placeBelow ? hoverPos.value.y + 18 : hoverPos.value.y - 10
  return { left: `${x}px`, top: `${y}px` }
})
</script>
