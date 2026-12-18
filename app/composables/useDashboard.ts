import type { NavigationMenuItem } from '@nuxt/ui'
import { createSharedComposable } from '@vueuse/core'

// Same breakpoint as `USidebar`
const isDesktop = () => window.matchMedia('(min-width: 64rem)').matches

const _useDashboard = () => {
  const route = useRoute()
  const router = useRouter()
  const isNotificationsSlideoverOpen = ref(false)
  const isSearchOpen = ref(false)

  // One model for both states of the sidebar: expanded on desktop, the menu on mobile.
  // Only the desktop state is kept between visits.
  const collapsed = useCookie<boolean>('sidebar-collapsed', { default: () => false })
  const isSidebarOpen = ref(!collapsed.value)

  watch(isSidebarOpen, (open) => {
    if (isDesktop()) {
      collapsed.value = !open
    }
  })

  defineShortcuts({
    'g-h': () => router.push('/'),
    'g-i': () => router.push('/inbox'),
    'g-c': () => router.push('/customers'),
    'g-s': () => router.push('/settings'),
    'n': () => isNotificationsSlideoverOpen.value = !isNotificationsSlideoverOpen.value,
    'meta_k': {
      usingInput: true,
      handler: () => isSearchOpen.value = !isSearchOpen.value
    }
  })

  // The menu covers the page on mobile, close it once a link is picked
  function closeSidebarOnMobile() {
    if (!isDesktop()) {
      isSidebarOpen.value = false
    }
  }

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

  watch(() => route.fullPath, () => {
    isNotificationsSlideoverOpen.value = false

    closeSidebarOnMobile()
  })

  return {
    isNotificationsSlideoverOpen,
    isSearchOpen,
    isSidebarOpen,
    closeSidebarOnMobile,
    links
  }
}

export const useDashboard = createSharedComposable(_useDashboard)
