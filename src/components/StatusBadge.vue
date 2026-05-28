<template>
  <span class="badge" :style="styleObj" :title="label">
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { clamp } from '../utils/format'

export type BadgeTone = 'neutral' | 'green' | 'cyan' | 'orange' | 'red' | 'purple'

const props = withDefaults(
  defineProps<{
    label: string
    tone?: BadgeTone
    size?: 'sm' | 'md'
  }>(),
  { tone: 'neutral', size: 'md' }
)

const toneMap: Record<BadgeTone, { bg: string; border: string; text: string }> = {
  neutral: { bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.10)', text: 'rgba(255,255,255,0.78)' },
  green: { bg: 'rgba(82,196,26,0.14)', border: 'rgba(82,196,26,0.26)', text: '#A8FF7A' },
  cyan: { bg: 'rgba(0,224,255,0.12)', border: 'rgba(0,224,255,0.24)', text: '#86F4FF' },
  orange: { bg: 'rgba(255,176,32,0.14)', border: 'rgba(255,176,32,0.26)', text: '#FFD08B' },
  red: { bg: 'rgba(255,77,79,0.14)', border: 'rgba(255,77,79,0.28)', text: '#FFB3B4' },
  purple: { bg: 'rgba(144,97,249,0.14)', border: 'rgba(144,97,249,0.28)', text: '#D2BDFF' },
}

const styleObj = computed(() => {
  const cfg = toneMap[props.tone]
  const px = props.size === 'sm' ? 8 : 10
  const py = props.size === 'sm' ? 2 : 3
  const fontSize = props.size === 'sm' ? 12 : 13
  return {
    padding: `${py}px ${px}px`,
    fontSize: `${fontSize}px`,
    background: cfg.bg,
    borderColor: cfg.border,
    color: cfg.text,
    maxWidth: `${clamp(props.label.length * 16, 60, 220)}px`,
  }
})
</script>
