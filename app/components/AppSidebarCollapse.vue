<script setup lang="ts">
const { isSidebarOpen } = useDashboard()
</script>

<template>
  <UButton
    :icon="isSidebarOpen ? 'i-lucide-panel-left-close' : 'i-lucide-panel-left-open'"
    color="neutral"
    variant="ghost"
    aria-label="Toggle sidebar"
    @click="isSidebarOpen = !isSidebarOpen"
  />
</template>
