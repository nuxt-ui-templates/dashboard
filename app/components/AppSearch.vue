<script setup lang="ts">
const route = useRoute()
const { isSearchOpen, links } = useDashboard()
const colorMode = useColorMode()

const groups = computed(() => [{
  id: 'links',
  label: 'Go to',
  items: links.flat()
}, {
  id: 'code',
  label: 'Code',
  items: [{
    id: 'source',
    label: 'View page source',
    icon: 'i-simple-icons-github',
    to: `https://github.com/nuxt-ui-templates/dashboard/blob/main/app/pages${route.path === '/' ? '/index' : route.path}.vue`,
    target: '_blank'
  }]
}, {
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
