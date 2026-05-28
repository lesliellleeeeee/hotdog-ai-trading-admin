<template>
  <teleport to="body">
    <div v-if="open" class="modal" role="dialog" aria-modal="true">
      <div class="modal__backdrop" @click="$emit('close')" />
      <div class="modal__panel" :style="{ width: `${width}px` }">
        <div class="modal__header">
          <div class="modal__title">
            <div class="modal__titleMain">{{ title }}</div>
            <div v-if="subtitle" class="modal__titleSub">{{ subtitle }}</div>
          </div>
          <button class="icon-btn" type="button" aria-label="关闭" @click="$emit('close')">
            <Icon name="close" :size="18" />
          </button>
        </div>
        <div class="modal__content">
          <slot />
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import Icon from './Icon.vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    title: string
    subtitle?: string
    width?: number
  }>(),
  { width: 860 }
)

const emit = defineEmits<{ (e: 'close'): void }>()

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

function handleKeydown(e: KeyboardEvent) {
  if (!props.open) return
  if (e.key === 'Escape') {
    emit('close')
  }
}
</script>
