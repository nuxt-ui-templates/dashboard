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

  watch(() => route.fullPath, () => {
    isNotificationsSlideoverOpen.value = false

    if (!isDesktop()) {
      isSidebarOpen.value = false
    }
  })

  return {
    isNotificationsSlideoverOpen,
    isSearchOpen,
    isSidebarOpen
  }
}

export const useDashboard = createSharedComposable(_useDashboard)
