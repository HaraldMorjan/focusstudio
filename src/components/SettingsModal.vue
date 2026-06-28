<script setup>
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '../stores/settings.js'

const settings = useSettingsStore()
const {
  settingsOpen,
  focusMin,
  shortBreakMin,
  longBreakMin,
  longBreakInterval,
  autoStartBreaks,
  autoStartFocus,
  soundEnabled,
} = storeToRefs(settings)
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="settingsOpen"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        @click.self="settings.closeSettings()"
      >
        <div
          class="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl"
          @click.stop
        >
          <div class="mb-5 flex items-center justify-between">
            <h2 id="settings-title" class="text-lg font-bold text-text">Settings</h2>
            <button
              type="button"
              class="rounded-lg p-1 text-muted hover:text-text"
              aria-label="Close settings"
              @click="settings.closeSettings()"
            >
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6 6 18M6 6l12 12" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <div class="space-y-4">
            <label class="block">
              <span class="text-xs font-medium text-muted">Focus (minutes)</span>
              <input
                v-model.number="focusMin"
                type="number"
                min="1"
                max="120"
                class="mt-1 w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-accent"
              />
            </label>
            <label class="block">
              <span class="text-xs font-medium text-muted">Short break</span>
              <input
                v-model.number="shortBreakMin"
                type="number"
                min="1"
                max="30"
                class="mt-1 w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-accent"
              />
            </label>
            <label class="block">
              <span class="text-xs font-medium text-muted">Long break</span>
              <input
                v-model.number="longBreakMin"
                type="number"
                min="1"
                max="60"
                class="mt-1 w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-accent"
              />
            </label>
            <label class="block">
              <span class="text-xs font-medium text-muted">Long break every N pomodoros</span>
              <input
                v-model.number="longBreakInterval"
                type="number"
                min="2"
                max="10"
                class="mt-1 w-full rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-accent"
              />
            </label>

            <label class="flex items-center gap-3 rounded-lg border border-border bg-surface-2 px-3 py-2.5">
              <input v-model="autoStartBreaks" type="checkbox" class="rounded accent-accent" />
              <span class="text-sm text-text">Auto-start breaks</span>
            </label>
            <label class="flex items-center gap-3 rounded-lg border border-border bg-surface-2 px-3 py-2.5">
              <input v-model="autoStartFocus" type="checkbox" class="rounded accent-accent" />
              <span class="text-sm text-text">Auto-start focus after break</span>
            </label>
            <label class="flex items-center gap-3 rounded-lg border border-border bg-surface-2 px-3 py-2.5">
              <input v-model="soundEnabled" type="checkbox" class="rounded accent-accent" />
              <span class="text-sm text-text">Sound on complete</span>
            </label>
          </div>

          <div class="mt-6 rounded-xl border border-border bg-surface-2 p-3 text-xs text-muted">
            <p class="font-semibold text-text">Keyboard shortcuts</p>
            <ul class="mt-2 space-y-1 font-mono">
              <li><kbd class="text-accent">Space</kbd> — start / pause</li>
              <li><kbd class="text-accent">R</kbd> — reset timer</li>
              <li><kbd class="text-accent">1</kbd> <kbd class="text-accent">2</kbd> <kbd class="text-accent">3</kbd> — focus / short / long</li>
              <li><kbd class="text-accent">Shift+S</kbd> — settings</li>
              <li><kbd class="text-accent">Esc</kbd> — close</li>
            </ul>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
