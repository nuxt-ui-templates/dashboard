<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const links = [[{
  label: 'General',
  icon: 'i-lucide-user',
  to: '/settings',
  exact: true
}, {
  label: 'Members',
  icon: 'i-lucide-users',
  to: '/settings/members'
}, {
  label: 'Notifications',
  icon: 'i-lucide-bell',
  to: '/settings/notifications'
}, {
  label: 'Security',
  icon: 'i-lucide-shield',
  to: '/settings/security'
}], [{
  label: 'Documentation',
  icon: 'i-lucide-book-open',
  to: 'https://ui.nuxt.com/docs/getting-started/installation/nuxt',
  target: '_blank'
}]] satisfies NavigationMenuItem[][]
</script>

<template>
  <div class="flex flex-col flex-1 min-w-0">
    <UDashboardNavbar title="Settings" :toggle="false">
      <template #leading>
        <AppSidebarCollapse />
      </template>
    </UDashboardNavbar>

    <div class="shrink-0 flex items-center gap-1.5 overflow-x-auto min-h-12.25 px-4 sm:px-6 border-b border-default">
      <!-- NOTE: The `-mx-1` class is used to align with the sidebar toggle button here. -->
      <UNavigationMenu :items="links" highlight class="-mx-1 flex-1" />
    </div>

    <div class="flex flex-col flex-1 overflow-y-auto p-4 sm:p-6 lg:py-12">
      <div class="flex flex-col gap-4 sm:gap-6 lg:gap-12 w-full lg:max-w-2xl mx-auto">
        <NuxtPage />
      </div>
    </div>
  </div>
</template>
