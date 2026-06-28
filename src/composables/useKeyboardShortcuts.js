import { onMounted, onUnmounted } from 'vue'
import { useTimerStore } from '../stores/timer.js'
import { useSettingsStore } from '../stores/settings.js'

export function useKeyboardShortcuts() {
  const timer = useTimerStore()
  const settings = useSettingsStore()

  function onKey(e) {
    const tag = e.target?.tagName
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable

    if (e.key === 'Escape') {
      settings.closeSettings()
      return
    }

    if (typing) return

    if (e.code === 'Space') {
      e.preventDefault()
      timer.toggle()
    } else if (e.key === 'r' || e.key === 'R') {
      timer.reset()
    } else if (e.key === '1') {
      timer.setMode('focus')
    } else if (e.key === '2') {
      timer.setMode('shortBreak')
    } else if (e.key === '3') {
      timer.setMode('longBreak')
    } else if (e.key === 's' || e.key === 'S') {
      if (e.shiftKey) settings.openSettings()
    }
  }

  onMounted(() => window.addEventListener('keydown', onKey))
  onUnmounted(() => window.removeEventListener('keydown', onKey))
}
