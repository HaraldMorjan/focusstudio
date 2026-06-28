<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTasksStore } from '../stores/tasks.js'

const tasks = useTasksStore()
const { pendingTasks, doneTasks, activeTaskId } = storeToRefs(tasks)
const newTitle = ref('')

function submit() {
  if (!newTitle.value.trim()) return
  tasks.addTask(newTitle.value)
  newTitle.value = ''
}
</script>

<template>
  <section class="rounded-2xl border border-border bg-surface p-5 shadow-sm">
    <div class="mb-4 flex items-center justify-between gap-2">
      <h2 class="text-sm font-semibold uppercase tracking-widest text-accent">Tasks</h2>
      <span class="text-xs text-muted">{{ pendingTasks.length }} open</span>
    </div>

    <form class="mb-4 flex gap-2" @submit.prevent="submit">
      <input
        v-model="newTitle"
        type="text"
        placeholder="What are you focusing on?"
        maxlength="120"
        class="min-w-0 flex-1 rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm text-text outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
      <button
        type="submit"
        class="shrink-0 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
      >
        Add
      </button>
    </form>

    <TransitionGroup name="slide-up" tag="ul" class="space-y-2">
      <li
        v-for="task in pendingTasks"
        :key="task.id"
        class="group flex items-start gap-3 rounded-xl border px-3 py-2.5 transition"
        :class="
          activeTaskId === task.id
            ? 'border-accent bg-accent-soft'
            : 'border-border bg-surface-2 hover:border-accent/40'
        "
      >
        <button
          type="button"
          class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border transition hover:border-accent"
          :aria-label="`Mark ${task.title} done`"
          @click="tasks.toggleDone(task.id)"
        />
        <button
          type="button"
          class="min-w-0 flex-1 text-left"
          @click="tasks.setActive(task.id)"
        >
          <span class="block truncate text-sm font-medium text-text">{{ task.title }}</span>
          <span v-if="task.focusMinutes" class="mt-0.5 block text-xs text-muted">
            {{ task.focusMinutes }} min focused
          </span>
        </button>
        <button
          type="button"
          class="shrink-0 rounded-lg p-1 text-muted opacity-0 transition group-hover:opacity-100 hover:text-red-400"
          aria-label="Remove task"
          @click="tasks.removeTask(task.id)"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6 6 18M6 6l12 12" stroke-linecap="round" />
          </svg>
        </button>
      </li>
    </TransitionGroup>

    <p v-if="!pendingTasks.length" class="py-6 text-center text-sm text-muted">
      Add a task to link focus sessions.
    </p>

    <details v-if="doneTasks.length" class="mt-4 border-t border-border pt-4">
      <summary class="cursor-pointer text-xs font-medium text-muted">
        Completed ({{ doneTasks.length }})
      </summary>
      <ul class="mt-2 space-y-1">
        <li
          v-for="task in doneTasks"
          :key="task.id"
          class="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted line-through"
        >
          <button type="button" class="text-left flex-1 truncate" @click="tasks.toggleDone(task.id)">
            {{ task.title }}
          </button>
          <span class="text-xs">{{ task.focusMinutes || 0 }}m</span>
        </li>
      </ul>
    </details>

    <p v-if="activeTaskId && pendingTasks.find((t) => t.id === activeTaskId)" class="mt-4 text-xs text-muted">
      Active focus target highlighted in green.
    </p>
  </section>
</template>
