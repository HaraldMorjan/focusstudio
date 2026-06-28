import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useLocalStorage } from '@vueuse/core'

export const useSettingsStore = defineStore('settings', () => {
  const focusMin = useLocalStorage('fs-focus-min', 25)
  const shortBreakMin = useLocalStorage('fs-short-min', 5)
  const longBreakMin = useLocalStorage('fs-long-min', 15)
  const longBreakInterval = useLocalStorage('fs-long-interval', 4)
  const autoStartBreaks = useLocalStorage('fs-auto-breaks', false)
  const autoStartFocus = useLocalStorage('fs-auto-focus', false)
  const soundEnabled = useLocalStorage('fs-sound', true)
  const theme = useLocalStorage('fs-theme', 'dark')
  const settingsOpen = ref(false)

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  function openSettings() {
    settingsOpen.value = true
  }

  function closeSettings() {
    settingsOpen.value = false
  }

  return {
    focusMin,
    shortBreakMin,
    longBreakMin,
    longBreakInterval,
    autoStartBreaks,
    autoStartFocus,
    soundEnabled,
    theme,
    settingsOpen,
    toggleTheme,
    openSettings,
    closeSettings,
  }
})
