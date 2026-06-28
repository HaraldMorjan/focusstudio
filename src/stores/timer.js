import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useIntervalFn } from '@vueuse/core'
import { useSettingsStore } from './settings.js'
import { useSessionsStore } from './sessions.js'
import { useTasksStore } from './tasks.js'
import { formatClock } from '../utils/time.js'

const MODE_META = {
  focus: { label: 'Focus', colorVar: 'var(--focus)' },
  shortBreak: { label: 'Short break', colorVar: 'var(--break)' },
  longBreak: { label: 'Long break', colorVar: 'var(--long)' },
}

export const useTimerStore = defineStore('timer', () => {
  const settings = useSettingsStore()
  const sessions = useSessionsStore()
  const tasks = useTasksStore()

  const mode = ref('focus')
  const status = ref('idle') // idle | running | paused
  const timeLeft = ref(settings.focusMin * 60)
  const completedPomodoros = ref(0)

  const durationForMode = computed(() => {
    if (mode.value === 'focus') return settings.focusMin * 60
    if (mode.value === 'shortBreak') return settings.shortBreakMin * 60
    return settings.longBreakMin * 60
  })

  const progress = computed(() => {
    const total = durationForMode.value
    if (!total) return 0
    return 1 - timeLeft.value / total
  })

  const modeMeta = computed(() => MODE_META[mode.value])

  const displayTime = computed(() => formatClock(timeLeft.value))

  watch([displayTime, status, mode], () => {
    if (status.value === 'running') {
      document.title = `${displayTime.value} · ${modeMeta.value.label} — Focus Studio`
    } else {
      document.title = 'Focus Studio'
    }
  })

  function resetTime() {
    timeLeft.value = durationForMode.value
  }

  function setMode(next) {
    pause()
    mode.value = next
    status.value = 'idle'
    resetTime()
  }

  function playChime() {
    if (!settings.soundEnabled) return
    try {
      const ctx = new AudioContext()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = mode.value === 'focus' ? 880 : 660
      gain.gain.setValueAtTime(0.08, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
      osc.start()
      osc.stop(ctx.currentTime + 0.6)
    } catch {
      /* ignore — audio blocked until user gesture */
    }
  }

  function onComplete() {
    pause()
    playChime()

    if (mode.value === 'focus') {
      const minutes = settings.focusMin
      const task = tasks.activeTask
      sessions.recordSession({
        mode: 'focus',
        minutes,
        taskId: task?.id,
        taskTitle: task?.title,
      })
      if (task) tasks.addFocusMinutes(task.id, minutes)
      completedPomodoros.value++

      const nextBreak =
        completedPomodoros.value % settings.longBreakInterval === 0
          ? 'longBreak'
          : 'shortBreak'
      setMode(nextBreak)
      if (settings.autoStartBreaks) start()
    } else {
      setMode('focus')
      if (settings.autoStartFocus) start()
    }
  }

  const { pause: pauseInterval, resume: resumeInterval } = useIntervalFn(
    () => {
      if (timeLeft.value <= 1) {
        timeLeft.value = 0
        onComplete()
        return
      }
      timeLeft.value--
    },
    1000,
    { immediate: false },
  )

  function start() {
    status.value = 'running'
    resumeInterval()
  }

  function pause() {
    status.value = 'paused'
    pauseInterval()
  }

  function toggle() {
    if (status.value === 'running') pause()
    else start()
  }

  function reset() {
    pause()
    status.value = 'idle'
    resetTime()
  }

  function skip() {
    pause()
    if (mode.value === 'focus') {
      onComplete()
    } else {
      setMode('focus')
    }
  }

  // When settings durations change while idle, sync the clock.
  watch(durationForMode, () => {
    if (status.value === 'idle') resetTime()
  })

  return {
    mode,
    status,
    timeLeft,
    completedPomodoros,
    durationForMode,
    progress,
    modeMeta,
    displayTime,
    setMode,
    start,
    pause,
    toggle,
    reset,
    skip,
  }
})
