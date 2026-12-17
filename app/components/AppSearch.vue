<script setup lang="ts">
import type { CommandPaletteGroup } from '@nuxt/ui'

const props = defineProps<{
  groups: CommandPaletteGroup[]
}>()

const { isSearchOpen } = useDashboard()
const colorMode = useColorMode()

const groups = computed(() => [...props.groups, {
  id: 'theme',
  label: 'Theme',
  items: [
    { label: 'System', value: 'system', icon: 'i-lucide-monitor' },
    { label: 'Light', value: 'light', icon: 'i-lucide-sun' },
    { label: 'Dark', value: 'dark', icon: 'i-lucide-moon' }
  ].map(item => ({
    ...item,
    active: colorMode.preference === item.value,
    onSelect: () => {
      colorMode.preference = item.value
    }
  }))
}])
</script>

<template>
  <UModal v-model:open="isSearchOpen" title="Search" :ui="{ content: 'sm:max-w-3xl h-full sm:h-112' }">
    <template #content>
      <UCommandPalette
        :groups="groups"
        close
        @update:model-value="isSearchOpen = false"
        @update:open="isSearchOpen = $event"
      />
    </template>
  </UModal>
</template>
