<template>
  <svg v-if="name === 'trend'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M4 16l6-6 4 4 6-8" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M20 6v6h-6" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'bolt'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M13 2L3 14h8l-1 8 11-14h-8l0-6z" :stroke="stroke" :stroke-width="strokeWidth" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'bot'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M10 3h4v3h-4V3z" :stroke="stroke" :stroke-width="strokeWidth" />
    <path
      d="M7 7h10a4 4 0 014 4v4a6 6 0 01-6 6H9a6 6 0 01-6-6v-4a4 4 0 014-4z"
      :stroke="stroke"
      :stroke-width="strokeWidth"
      stroke-linejoin="round"
    />
    <path d="M8.5 12h.01M15.5 12h.01" :stroke="stroke" :stroke-width="strokeWidth + 1" stroke-linecap="round" />
    <path d="M9 16c1 1 5 1 6 0" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
  </svg>
  <svg v-else-if="name === 'alert'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M12 3l10 18H2L12 3z" :stroke="stroke" :stroke-width="strokeWidth" stroke-linejoin="round" />
    <path d="M12 9v5" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
    <path d="M12 17h.01" :stroke="stroke" :stroke-width="strokeWidth + 2" stroke-linecap="round" />
  </svg>
  <svg v-else-if="name === 'coins'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M6 7c0-2.2 3.1-4 7-4s7 1.8 7 4-3.1 4-7 4-7-1.8-7-4z" :stroke="stroke" :stroke-width="strokeWidth" />
    <path d="M6 7v10c0 2.2 3.1 4 7 4s7-1.8 7-4V7" :stroke="stroke" :stroke-width="strokeWidth" stroke-linejoin="round" />
    <path d="M6 12c0 2.2 3.1 4 7 4s7-1.8 7-4" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
  </svg>
  <svg v-else-if="name === 'activity'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M3 12h4l2-6 4 12 2-6h6" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'clock'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M12 21a9 9 0 110-18 9 9 0 010 18z" :stroke="stroke" :stroke-width="strokeWidth" />
    <path d="M12 7v5l3 2" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'search'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M10.5 18a7.5 7.5 0 110-15 7.5 7.5 0 010 15z" :stroke="stroke" :stroke-width="strokeWidth" />
    <path d="M16.5 16.5L21 21" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
  </svg>
  <svg v-else-if="name === 'filter'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M4 5h16l-6 7v6l-4 2v-8L4 5z" :stroke="stroke" :stroke-width="strokeWidth" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'copy'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M9 9h10v12H9V9z" :stroke="stroke" :stroke-width="strokeWidth" />
    <path
      d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1"
      :stroke="stroke"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
    />
  </svg>
  <svg v-else-if="name === 'logout'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M10 7V6a2 2 0 012-2h7a2 2 0 012 2v12a2 2 0 01-2 2h-7a2 2 0 01-2-2v-1" :stroke="stroke" :stroke-width="strokeWidth" />
    <path d="M4 12h10" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
    <path d="M7 9l-3 3 3 3" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'user'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" :stroke="stroke" :stroke-width="strokeWidth" />
    <path d="M4 20a8 8 0 0116 0" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
  </svg>
  <svg v-else-if="name === 'systemUser'" :style="common" viewBox="0 0 16 16" fill="none">
    <path
      d="M2.65926 9.77346L1.64594 8.76011C1.2326 8.34678 1.2326 7.66677 1.64594 7.25344L2.65926 6.24009C2.8326 6.06676 2.9726 5.72676 2.9726 5.48676V4.05341C2.9726 3.46674 3.4526 2.98676 4.03927 2.98676H5.4726C5.7126 2.98676 6.0526 2.84678 6.22593 2.67344L7.23926 1.6601C7.65259 1.24676 8.3326 1.24676 8.74593 1.6601L9.75928 2.67344C9.93261 2.84678 10.2726 2.98676 10.5126 2.98676H11.9459C12.5326 2.98676 13.0126 3.46674 13.0126 4.05341V5.48676C13.0126 5.72676 13.1526 6.06676 13.3259 6.24009L14.3393 7.25344C14.7526 7.66677 14.7526 8.34678 14.3393 8.76011L13.3259 9.77346C13.1526 9.94679 13.0126 10.2868 13.0126 10.5268V11.9601C13.0126 12.5467 12.5326 13.0268 11.9459 13.0268H10.5126C10.2726 13.0268 9.93261 13.1668 9.75928 13.3401L8.74593 14.3535C8.3326 14.7668 7.65259 14.7668 7.23926 14.3535L6.22593 13.3401C6.0526 13.1668 5.7126 13.0268 5.4726 13.0268H4.03927C3.4526 13.0268 2.9726 12.5467 2.9726 11.9601V10.5268C2.9726 10.2801 2.8326 9.94013 2.65926 9.77346Z"
      fill="white"
    />
    <path d="M6 10L10 6" stroke="#0F1112" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M9.66268 9.66683H9.66867" stroke="#0F1112" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M6.32967 6.33333H6.33566" stroke="#0F1112" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'menu'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M4 7h16M4 12h16M4 17h16" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
  </svg>
  <svg v-else-if="name === 'close'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M6 6l12 12M18 6L6 18" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
  </svg>
  <svg v-else-if="name === 'chevronDown'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M6 9l6 6 6-6" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <svg v-else-if="name === 'external'" :style="common" viewBox="0 0 16 16" fill="none">
    <path
      d="M2.33297 13.6666C2.8863 14.22 3.77964 14.22 4.33297 13.6666L12.9996 4.99996C13.553 4.44663 13.553 3.55329 12.9996 2.99996C12.4463 2.44663 11.553 2.44663 10.9996 2.99996L2.33297 11.6666C1.77964 12.22 1.77964 13.1133 2.33297 13.6666Z"
      stroke="white"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path d="M12.0068 5.99316L10.0068 3.99316" stroke="white" stroke-linecap="round" stroke-linejoin="round" />
    <path
      d="M5.66699 1.62683L6.66699 1.3335L6.37366 2.3335L6.66699 3.3335L5.66699 3.04016L4.66699 3.3335L4.96033 2.3335L4.66699 1.3335L5.66699 1.62683Z"
      stroke="white"
      stroke-width="0.666667"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M3 5.62683L4 5.3335L3.70667 6.3335L4 7.3335L3 7.04016L2 7.3335L2.29333 6.3335L2 5.3335L3 5.62683Z"
      stroke="white"
      stroke-width="0.666667"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M13 8.95984L14 8.6665L13.7067 9.6665L14 10.6665L13 10.3732L12 10.6665L12.2933 9.6665L12 8.6665L13 8.95984Z"
      stroke="white"
      stroke-width="0.666667"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
  <svg v-else-if="name === 'info'" :style="common" viewBox="0 0 24 24" fill="none">
    <path d="M12 22a10 10 0 110-20 10 10 0 010 20z" :stroke="stroke" :stroke-width="strokeWidth" />
    <path d="M12 10v7" :stroke="stroke" :stroke-width="strokeWidth" stroke-linecap="round" />
    <path d="M12 7h.01" :stroke="stroke" :stroke-width="strokeWidth + 2" stroke-linecap="round" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    name:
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
    size?: number
    tone?: string
    style?: Record<string, string | number>
  }>(),
  { size: 18, tone: 'var(--text)' }
)

const stroke = 'currentColor'
const strokeWidth = 1.8

const common = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
  display: 'inline-block',
  color: props.tone,
  flex: '0 0 auto',
  ...(props.style ?? {}),
}))
</script>
