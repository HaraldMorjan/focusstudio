<script setup>
import { storeToRefs } from 'pinia'
import { useSessionsStore } from '../stores/sessions.js'
import { useTasksStore } from '../stores/tasks.js'
import { formatMinutes } from '../utils/time.js'
import WeekChart from './WeekChart.vue'

const sessions = useSessionsStore()
const tasks = useTasksStore()
const { todayMinutes, todayPomodoros, weekTotal, streak, recentSessions } =
  storeToRefs(sessions)
const { totalFocusMinutes } = storeToRefs(tasks)

function modeLabel(mode) {
  if (mode === 'focus') return 'Focus'
  if (mode === 'shortBreak') return 'Break'
  return 'Long break'
}
</script>

<template>
  <section class="rounded-2xl border border-border bg-surface p-5 shadow-sm">
    <h2 class="text-sm font-semibold uppercase tracking-widest text-accent">Analytics</h2>

    <dl class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div class="rounded-xl border border-border bg-surface-2 p-3">
        <dt class="text-xs text-muted">Today</dt>
        <dd class="mt-1 text-2xl font-bold tabular-nums text-text">{{ formatMinutes(todayMinutes) }}</dd>
      </div>
      <div class="rounded-xl border border-border bg-surface-2 p-3">
        <dt class="text-xs text-muted">Pomodoros</dt>
        <dd class="mt-1 text-2xl font-bold tabular-nums text-text">{{ todayPomodoros }}</dd>
      </div>
      <div class="rounded-xl border border-border bg-surface-2 p-3">
        <dt class="text-xs text-muted">Streak</dt>
        <dd class="mt-1 text-2xl font-bold tabular-nums text-text">{{ streak }}d</dd>
      </div>
      <div class="rounded-xl border border-border bg-surface-2 p-3">
        <dt class="text-xs text-muted">This week</dt>
        <dd class="mt-1 text-2xl font-bold tabular-nums text-text">{{ formatMinutes(weekTotal) }}</dd>
      </div>
    </dl>

    <p class="mt-4 text-xs text-muted">
      All-time task focus: {{ formatMinutes(totalFocusMinutes) }}
    </p>

    <WeekChart />

    <div v-if="recentSessions.length" class="mt-5 border-t border-border pt-4">
      <h3 class="text-xs font-semibold uppercase tracking-widest text-muted">Recent</h3>
      <ul class="mt-2 max-h-40 space-y-1.5 overflow-y-auto">
        <li
          v-for="s in recentSessions.slice(0, 6)"
          :key="s.id"
          class="flex items-center justify-between gap-2 rounded-lg bg-surface-2 px-2.5 py-1.5 text-xs"
        >
          <span class="truncate text-text">
            <span class="font-medium text-accent">{{ modeLabel(s.mode) }}</span>
            <span v-if="s.taskTitle" class="text-muted"> · {{ s.taskTitle }}</span>
          </span>
          <span class="shrink-0 tabular-nums text-muted">{{ s.minutes }}m</span>
        </li>
      </ul>
    </div>
  </section>
</template>
