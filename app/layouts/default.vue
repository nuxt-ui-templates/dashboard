<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const toast = useToast()

const { isSidebarOpen, isSearchOpen, closeSidebarOnMobile } = useDashboard()

const links = [[{
  label: 'Home',
  icon: 'i-lucide-house',
  to: '/',
  onSelect: closeSidebarOnMobile
}, {
  label: 'Inbox',
  icon: 'i-lucide-inbox',
  to: '/inbox',
  badge: '4',
  onSelect: closeSidebarOnMobile
}, {
  label: 'Customers',
  icon: 'i-lucide-users',
  to: '/customers',
  onSelect: closeSidebarOnMobile
}, {
  label: 'Settings',
  to: '/settings',
  icon: 'i-lucide-settings',
  defaultOpen: true,
  type: 'trigger',
  children: [{
    label: 'General',
    to: '/settings',
    exact: true,
    onSelect: closeSidebarOnMobile
  }, {
    label: 'Members',
    to: '/settings/members',
    onSelect: closeSidebarOnMobile
  }, {
    label: 'Notifications',
    to: '/settings/notifications',
    onSelect: closeSidebarOnMobile
  }, {
    label: 'Security',
    to: '/settings/security',
    onSelect: closeSidebarOnMobile
  }]
}], [{
  label: 'Feedback',
  icon: 'i-lucide-message-circle',
  to: 'https://github.com/nuxt-ui-templates/dashboard',
  target: '_blank'
}, {
  label: 'Help & Support',
  icon: 'i-lucide-info',
  to: 'https://github.com/nuxt-ui-templates/dashboard',
  target: '_blank'
}]] satisfies NavigationMenuItem[][]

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
}])

onMounted(async () => {
  const cookie = useCookie('cookie-consent')
  if (cookie.value === 'accepted') {
    return
  }

  toast.add({
    title: 'We use first-party cookies to enhance your experience on our website.',
    duration: 0,
    close: false,
    actions: [{
      label: 'Accept',
      color: 'neutral',
      variant: 'outline',
      onClick: () => {
        cookie.value = 'accepted'
      }
    }, {
      label: 'Opt out',
      color: 'neutral',
      variant: 'ghost'
    }]
  })
})
</script>

<template>
  <div class="flex h-svh overflow-hidden">
    <USidebar
      v-model:open="isSidebarOpen"
      collapsible="icon"
      :ui="{ container: 'bg-elevated/25' }"
    >
      <template #header="{ state, close }">
        <TeamsMenu :collapsed="state === 'collapsed'" />

        <UButton
          icon="i-lucide-x"
          color="neutral"
          variant="ghost"
          aria-label="Close menu"
          class="lg:hidden"
          @click="close"
        />
      </template>

      <template #default="{ state }">
        <UButton
          icon="i-lucide-search"
          :label="state === 'collapsed' ? undefined : 'Search...'"
          color="neutral"
          :variant="state === 'collapsed' ? 'ghost' : 'outline'"
          :square="state === 'collapsed'"
          aria-label="Search"
          class="bg-transparent ring-default"
          @click="isSearchOpen = true"
        >
          <template v-if="state === 'expanded'" #trailing>
            <div class="flex items-center gap-0.5 ms-auto">
              <UKbd value="meta" variant="subtle" />
              <UKbd value="k" variant="subtle" />
            </div>
          </template>
        </UButton>

        <UNavigationMenu
          :collapsed="state === 'collapsed'"
          :items="links[0]"
          orientation="vertical"
          tooltip
          popover
        />

        <UNavigationMenu
          :collapsed="state === 'collapsed'"
          :items="links[1]"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>

      <template #footer="{ state }">
        <UserMenu :collapsed="state === 'collapsed'" />
      </template>
    </USidebar>

    <slot />

    <AppSearch :groups="groups" />

    <NotificationsSlideover />
  </div>
</template>
