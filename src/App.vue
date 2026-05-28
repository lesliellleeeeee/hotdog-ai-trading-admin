<template>
  <router-view v-slot="{ Component }">
    <component v-if="route.path === '/login'" :is="Component" />
    <AppLayout v-else :path="route.path">
      <component :is="Component" />
    </AppLayout>
  </router-view>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import AppLayout from './components/AppLayout.vue'

const route = useRoute()
</script>
