<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useTimerStore } from '../stores/timer.js'

const timer = useTimerStore()
const { progress, displayTime, modeMeta, status, mode } = storeToRefs(timer)

const circumference = 2 * Math.PI * 120
const dashOffset = computed(() => circumference * (1 - progress.value))

const ringColor = computed(() => modeMeta.value.colorVar)
</script>

<template>
  <section class="flex flex-col items-center" aria-label="Pomodoro timer">
    <!-- Mode tabs -->
    <div
      class="mb-8 inline-flex rounded-xl border border-border bg-surface p-1"
      role="tablist"
      aria-label="Timer mode"
    >
      <button
        v-for="m in [
          { id: 'focus', label: 'Focus', key: '1' },
          { id: 'shortBreak', label: 'Break', key: '2' },
          { id: 'longBreak', label: 'Long', key: '3' },
        ]"
        :key="m.id"
        type="button"
        role="tab"
        :aria-selected="mode === m.id"
        class="rounded-lg px-4 py-2 text-sm font-medium transition"
        :class="
          mode === m.id
            ? 'bg-accent text-white shadow-sm'
            : 'text-muted hover:text-text'
        "
        @click="timer.setMode(m.id)"
      >
        {{ m.label }}
      </button>
    </div>

    <!-- Ring -->
    <div class="relative">
      <svg
        class="h-72 w-72 -rotate-90 sm:h-80 sm:w-80"
        viewBox="0 0 260 260"
        aria-hidden="true"
      >
        <circle
          cx="130"
          cy="130"
          r="120"
          fill="none"
          stroke="var(--border)"
          stroke-width="8"
        />
        <circle
          cx="130"
          cy="130"
          r="120"
          fill="none"
          :stroke="ringColor"
          stroke-width="8"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
          class="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>

      <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p class="text-xs font-semibold uppercase tracking-[0.2em]" :style="{ color: ringColor }">
          {{ modeMeta.label }}
        </p>
        <p
          class="mt-2 font-mono text-6xl font-medium tabular-nums tracking-tight sm:text-7xl"
          aria-live="polite"
          :aria-label="`${displayTime} remaining`"
        >
          {{ displayTime }}
        </p>
        <p class="mt-2 text-sm text-muted capitalize">{{ status }}</p>
      </div>
    </div>

    <!-- Controls -->
    <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        class="min-w-[7rem] rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:brightness-110"
        @click="timer.toggle()"
      >
        {{ status === 'running' ? 'Pause' : status === 'paused' ? 'Resume' : 'Start' }}
      </button>
      <button
        type="button"
        class="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-muted transition hover:text-text"
        @click="timer.reset()"
      >
        Reset
      </button>
      <button
        type="button"
        class="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-muted transition hover:text-text"
        @click="timer.skip()"
      >
        Skip
      </button>
    </div>

    <p class="mt-4 text-center text-xs text-muted">
      <kbd class="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono">Space</kbd>
      start/pause ·
      <kbd class="rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono">R</kbd>
      reset
    </p>
  </section>
</template>
