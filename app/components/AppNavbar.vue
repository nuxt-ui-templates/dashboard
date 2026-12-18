<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  collapse?: boolean
}>(), {
  title: undefined,
  collapse: true
})

const { isSidebarOpen } = useDashboard()
</script>

<template>
  <UDashboardNavbar :title="title" :toggle="false">
    <template #leading>
      <UButton
        v-if="collapse"
        :icon="isSidebarOpen ? 'i-lucide-panel-left-close' : 'i-lucide-panel-left-open'"
        color="neutral"
        variant="ghost"
        aria-label="Toggle sidebar"
        :aria-expanded="isSidebarOpen"
        @click="isSidebarOpen = !isSidebarOpen"
      />

      <slot name="leading" />
    </template>

    <template #trailing>
      <slot name="trailing" />
    </template>

    <template #right>
      <slot name="right" />
    </template>
  </UDashboardNavbar>
</template>
