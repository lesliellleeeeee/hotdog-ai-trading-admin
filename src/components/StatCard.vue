<template>
  <button class="stat-card" :class="`tone-${tone}`" type="button" :title="computedTitle" @click="$emit('click')">
    <div class="stat-card__top">
      <div class="stat-card__name">{{ name }}</div>
      <div class="stat-card__icon">
        <Icon :name="icon" :size="18" />
      </div>
    </div>
    <div class="stat-card__value">{{ value }}</div>
    <div class="stat-card__delta">{{ delta }}</div>
    <div v-if="subText" class="stat-card__sub">{{ subText }}</div>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'

type Tone = 'green' | 'cyan' | 'orange' | 'red' | 'neutral'

const props = defineProps<{
  name: string
  value: string
  delta: string
  description?: string
  subText?: string
  tone?: Tone
  icon:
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
}>()

defineEmits<{ (e: 'click'): void }>()

const tone = computed(() => props.tone ?? 'neutral')

const computedTitle = computed(() => {
  return props.description ? `${props.name}\n${props.description}` : props.name
})
</script>
