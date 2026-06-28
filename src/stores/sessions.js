import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useLocalStorage } from '@vueuse/core'
import { lastNDays, todayKey } from '../utils/time.js'

export const useSessionsStore = defineStore('sessions', () => {
  const sessions = useLocalStorage('fs-sessions', [])

  const todayMinutes = computed(() => {
    const key = todayKey()
    return sessions.value
      .filter((s) => s.date === key && s.mode === 'focus')
      .reduce((sum, s) => sum + s.minutes, 0)
  })

  const todayPomodoros = computed(() =>
    sessions.value.filter((s) => s.date === todayKey() && s.mode === 'focus').length,
  )

  const weekData = computed(() => {
    const days = lastNDays(7)
    return days.map((date) => ({
      date,
      minutes: sessions.value
        .filter((s) => s.date === date && s.mode === 'focus')
        .reduce((sum, s) => sum + s.minutes, 0),
    }))
  })

  const weekTotal = computed(() =>
    weekData.value.reduce((sum, d) => sum + d.minutes, 0),
  )

  const streak = computed(() => {
    let count = 0
    const d = new Date()
    for (;;) {
      const key = todayKey(d)
      const hasFocus = sessions.value.some((s) => s.date === key && s.mode === 'focus')
      if (!hasFocus) break
      count++
      d.setDate(d.getDate() - 1)
    }
    return count
  })

  const recentSessions = computed(() =>
    [...sessions.value]
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
      .slice(0, 8),
  )

  function recordSession({ mode, minutes, taskId, taskTitle }) {
    sessions.value.unshift({
      id: `s-${Date.now()}`,
      mode,
      minutes,
      taskId: taskId ?? null,
      taskTitle: taskTitle ?? null,
      date: todayKey(),
      completedAt: new Date().toISOString(),
    })
    // Keep storage lean — last 500 sessions max
    if (sessions.value.length > 500) {
      sessions.value = sessions.value.slice(0, 500)
    }
  }

  return {
    sessions,
    todayMinutes,
    todayPomodoros,
    weekData,
    weekTotal,
    streak,
    recentSessions,
    recordSession,
  }
})
