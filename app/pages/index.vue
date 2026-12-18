<script setup lang="ts">
import { sub } from 'date-fns'
import type { DropdownMenuItem } from '@nuxt/ui'
import type { Period, Range } from '~/types'

const { isNotificationsSlideoverOpen } = useDashboard()

const items = [[{
  label: 'New mail',
  icon: 'i-lucide-send',
  to: '/inbox'
}, {
  label: 'New customer',
  icon: 'i-lucide-user-plus',
  to: '/customers'
}]] satisfies DropdownMenuItem[][]

const range = shallowRef<Range>({
  start: sub(new Date(), { days: 14 }),
  end: new Date()
})
const period = ref<Period>('daily')
</script>

<template>
  <div class="flex flex-col flex-1 min-w-0">
    <UDashboardNavbar title="Home" :toggle="false" :ui="{ right: 'gap-3' }">
      <template #leading>
        <AppSidebarCollapse />
      </template>

      <template #right>
        <UTooltip text="Notifications" :kbds="['n']">
          <UButton
            color="neutral"
            variant="ghost"
            square
            @click="isNotificationsSlideoverOpen = true"
          >
            <UChip color="error" inset>
              <UIcon name="i-lucide-bell" class="size-5 shrink-0" />
            </UChip>
          </UButton>
        </UTooltip>

        <UDropdownMenu :items="items">
          <UButton icon="i-lucide-plus" size="md" class="rounded-full" />
        </UDropdownMenu>
      </template>
    </UDashboardNavbar>

    <div class="shrink-0 flex items-center gap-1.5 overflow-x-auto min-h-12.25 px-4 sm:px-6 border-b border-default">
      <!-- NOTE: The `-ms-1` class is used to align with the sidebar toggle button here. -->
      <HomeDateRangePicker v-model="range" class="-ms-1" />

      <HomePeriodSelect v-model="period" :range="range" />
    </div>

    <div class="flex flex-col gap-4 sm:gap-6 flex-1 overflow-y-auto p-4 sm:p-6">
      <HomeStats :period="period" :range="range" />
      <HomeChart :period="period" :range="range" />
      <HomeSales :period="period" :range="range" />
    </div>
  </div>
</template>
