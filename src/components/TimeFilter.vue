<template>
  <div class="timeFilter timeFilter--header">
    <div class="timeFilter__pills" role="tablist" aria-label="统计时间范围">
      <button
        type="button"
        :class="['rangeBtn', modelValue === '24h' ? 'rangeBtn--active' : '']"
        @click="setPreset('24h')"
      >
        最近24h
      </button>
      <button type="button" :class="['rangeBtn', modelValue === '7d' ? 'rangeBtn--active' : '']" @click="setPreset('7d')">
        最近7天
      </button>
      <button type="button" :class="['rangeBtn', modelValue === '15d' ? 'rangeBtn--active' : '']" @click="setPreset('15d')">
        最近15天
      </button>
      <button type="button" :class="['rangeBtn', modelValue === '30d' ? 'rangeBtn--active' : '']" @click="setPreset('30d')">
        最近30天
      </button>
      <button type="button" :class="['rangeBtn', modelValue === 'custom' ? 'rangeBtn--active' : '']" @click="toggleCustom">
        自定义
      </button>
      <span v-if="modelValue === 'custom' && customDateLabel" class="timeFilter__current timeFilter__current--inline" :title="customDateLabel">
        {{ customDateLabel }}
      </span>
    </div>

    <div v-if="customOpen" class="timeFilter__panel" role="dialog" aria-label="自定义日期范围">
      <div class="timeFilter__grid">
        <div class="timeFilter__field">
          <div class="timeFilter__label">开始日期</div>
          <input class="input input--inline" type="date" v-model="customStartDate" @input="customError = ''" />
        </div>
        <div class="timeFilter__field">
          <div class="timeFilter__label">结束日期</div>
          <input class="input input--inline" type="date" v-model="customEndDate" @input="customError = ''" />
        </div>
      </div>
      <div v-if="customError" class="timeFilter__error">{{ customError }}</div>
      <div class="timeFilter__actions">
        <button class="btn btn-primary btn-sm" type="button" @click="applyCustomRange">应用</button>
        <button class="btn btn-ghost btn-sm" type="button" @click="resetRange">重置</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { DashboardRange } from '../types'

defineProps<{ modelValue: DashboardRange }>()
const emit = defineEmits<{ (e: 'update:modelValue', v: DashboardRange): void }>()

const customOpen = ref(false)
const customStartDate = ref('')
const customEndDate = ref('')
const customDateLabel = ref('')
const customError = ref('')

function setPreset(v: Exclude<DashboardRange, 'custom'>) {
  emit('update:modelValue', v)
  customOpen.value = false
  customError.value = ''
}

function toggleCustom() {
  customError.value = ''
  customOpen.value = !customOpen.value
}

function applyCustomRange() {
  customError.value = ''
  const start = customStartDate.value.trim()
  const end = customEndDate.value.trim()
  if (!start || !end) {
    customError.value = '请填写开始日期与结束日期'
    return
  }
  if (start > end) {
    customError.value = '开始日期不能晚于结束日期'
    return
  }
  emit('update:modelValue', 'custom')
  customDateLabel.value = `${start} ~ ${end}`
  customOpen.value = false
}

function resetRange() {
  emit('update:modelValue', '24h')
  customOpen.value = false
  customStartDate.value = ''
  customEndDate.value = ''
  customDateLabel.value = ''
  customError.value = ''
}
</script>
