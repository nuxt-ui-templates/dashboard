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
      <template v-if="collapse">
        <UButton
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          aria-label="Open sidebar"
          class="lg:hidden"
          @click="isSidebarOpen = true"
        />

        <UButton
          :icon="isSidebarOpen ? 'i-lucide-panel-left-close' : 'i-lucide-panel-left-open'"
          color="neutral"
          variant="ghost"
          :aria-label="isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'"
          class="hidden lg:inline-flex"
          :aria-expanded="isSidebarOpen"
          @click="isSidebarOpen = !isSidebarOpen"
        />
      </template>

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
