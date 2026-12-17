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
  <UHeader :toggle="false" :ui="{ root: 'shrink-0', container: 'max-w-none lg:px-6', left: 'min-w-0', right: 'shrink-0' }">
    <template #left>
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
    </template>

    <template #right>
      <slot name="end" />
    </template>
  </UHeader>
</template>
