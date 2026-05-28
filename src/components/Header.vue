<template>
  <header class="header">
    <div class="header__left">
      <div class="header__title">{{ title }}</div>
      <div class="header__desc">{{ description }}</div>
    </div>
    <div class="header__right">
      <slot name="right" />
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>
