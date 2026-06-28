<script setup>
import { watchEffect } from 'vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from './stores/settings.js'
import { useKeyboardShortcuts } from './composables/useKeyboardShortcuts.js'
import AppHeader from './components/AppHeader.vue'
import FocusTimer from './components/FocusTimer.vue'
import TaskPanel from './components/TaskPanel.vue'
import StatsPanel from './components/StatsPanel.vue'
import SettingsModal from './components/SettingsModal.vue'

const settings = useSettingsStore()
const { theme } = storeToRefs(settings)

watchEffect(() => {
  document.documentElement.classList.toggle('light', theme.value === 'light')
})

useKeyboardShortcuts()
</script>

<template>
  <div class="app-bg min-h-screen">
    <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <AppHeader />

      <main class="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem] lg:gap-8">
        <FocusTimer />
        <aside class="flex flex-col gap-6">
          <TaskPanel />
          <StatsPanel />
        </aside>
      </main>

      <footer class="mt-12 border-t border-border pt-6 text-center text-xs text-muted">
        Built with
        <span class="font-semibold text-[#42b883]">Vue 3</span>
        · Pinia · VueUse · Tailwind
      </footer>
    </div>

    <SettingsModal />
  </div>
</template>
