<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  toggle?: boolean
}>(), {
  toggle: true
})

const { isSidebarOpen } = useDashboard()
</script>

<template>
  <div class="h-(--ui-header-height) shrink-0 flex items-center justify-between gap-1.5 px-4 sm:px-6 border-b border-default">
    <div class="flex items-center gap-1.5 min-w-0">
      <UButton
        v-if="toggle"
        :icon="isSidebarOpen ? 'i-lucide-panel-left-close' : 'i-lucide-panel-left-open'"
        color="neutral"
        variant="ghost"
        aria-label="Toggle sidebar"
        @click="isSidebarOpen = !isSidebarOpen"
      />

      <slot name="leading" />

      <h1 v-if="title" class="font-semibold text-highlighted truncate">
        {{ title }}
      </h1>

      <slot name="trailing" />
    </div>

    <div class="flex items-center shrink-0 gap-1.5">
      <slot name="end" />
    </div>
  </div>
</template>
