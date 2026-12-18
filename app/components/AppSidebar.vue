<script setup lang="ts">
const { isSidebarOpen, isSearchOpen, links } = useDashboard()
</script>

<template>
  <USidebar
    v-model:open="isSidebarOpen"
    collapsible="icon"
    rail
    :menu="{ title: 'Navigation' }"
    :ui="{ container: 'bg-elevated/25', header: 'border-b-0', body: 'py-2' }"
  >
    <template #header="{ state, close }">
      <UButton
        icon="i-lucide-x"
        color="neutral"
        variant="ghost"
        aria-label="Close sidebar"
        class="lg:hidden"
        @click="close"
      />

      <TeamsMenu :collapsed="state === 'collapsed'" />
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
          <div class="hidden lg:flex items-center gap-0.5 ms-auto">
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
</template>
