<script setup>
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '../stores/settings.js'

const settings = useSettingsStore()
const { theme } = storeToRefs(settings)
</script>

<template>
  <header class="flex flex-wrap items-center justify-between gap-4">
    <div class="flex items-center gap-3">
      <div
        class="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent"
        aria-hidden="true"
      >
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" stroke-linecap="round" />
        </svg>
      </div>
      <div>
        <h1 class="text-lg font-bold tracking-tight text-text">Focus Studio</h1>
        <p class="text-xs text-muted">Pomodoro · Tasks · Analytics</p>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <button
        type="button"
        class="rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-muted transition hover:border-accent hover:text-text"
        title="Keyboard: Space start/pause · R reset · 1/2/3 modes · Shift+S settings"
        @click="settings.openSettings()"
      >
        <span class="hidden sm:inline">Shortcuts</span>
        <span class="sm:hidden">?</span>
      </button>
      <button
        type="button"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted transition hover:text-text"
        :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
        @click="settings.toggleTheme()"
      >
        <svg v-if="theme === 'dark'" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
        <svg v-else class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>
    </div>
  </header>
</template>
