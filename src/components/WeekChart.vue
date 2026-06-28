<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useSessionsStore } from '../stores/sessions.js'
import { dayLabel } from '../utils/time.js'

const sessions = useSessionsStore()
const { weekData, weekTotal } = storeToRefs(sessions)

const maxMinutes = computed(() =>
  Math.max(1, ...weekData.value.map((d) => d.minutes)),
)
</script>

<template>
  <div class="mt-4">
    <div class="flex h-36 items-end justify-between gap-2 sm:gap-3" role="img" :aria-label="`Focus minutes per day, ${weekTotal} total this week`">
      <div
        v-for="day in weekData"
        :key="day.date"
        class="flex flex-1 flex-col items-center gap-2"
      >
        <span class="text-[0.65rem] font-mono tabular-nums text-muted">
          {{ day.minutes || '' }}
        </span>
        <div class="relative flex w-full justify-center" style="height: 5rem">
          <div
            class="absolute bottom-0 w-full max-w-[2rem] rounded-t-md bg-accent/80 transition-all duration-500"
            :style="{ height: `${(day.minutes / maxMinutes) * 100}%`, minHeight: day.minutes ? '4px' : '0' }"
          />
        </div>
        <span class="text-[0.65rem] font-medium text-muted">{{ dayLabel(day.date) }}</span>
      </div>
    </div>
  </div>
</template>
