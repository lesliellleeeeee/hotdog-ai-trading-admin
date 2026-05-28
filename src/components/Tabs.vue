<template>
  <div class="tabs" role="tablist">
    <button
      v-for="it in items"
      :key="it.key"
      type="button"
      role="tab"
      :aria-selected="it.key === value"
      :class="['tab', it.key === value ? 'tab--active' : '']"
      @click="$emit('change', it.key)"
    >
      <span>{{ it.label }}</span>
      <span v-if="it.badge" class="tab__badge">{{ it.badge }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
export interface TabItem<T extends string> {
  key: T
  label: string
  badge?: string
}

defineProps<{
  items: TabItem<string>[]
  value: string
}>()

defineEmits<{ (e: 'change', next: string): void }>()
</script>
