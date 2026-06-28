import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useLocalStorage } from '@vueuse/core'

let nextId = 1

export const useTasksStore = defineStore('tasks', () => {
  const tasks = useLocalStorage('fs-tasks', [])
  const activeTaskId = useLocalStorage('fs-active-task', null)

  const activeTask = computed(() =>
    tasks.value.find((t) => t.id === activeTaskId.value) ?? null,
  )

  const pendingTasks = computed(() => tasks.value.filter((t) => !t.done))
  const doneTasks = computed(() => tasks.value.filter((t) => t.done))

  const totalFocusMinutes = computed(() =>
    tasks.value.reduce((sum, t) => sum + (t.focusMinutes || 0), 0),
  )

  function addTask(title) {
    const trimmed = title.trim()
    if (!trimmed) return null
    const task = {
      id: `t-${Date.now()}-${nextId++}`,
      title: trimmed,
      done: false,
      focusMinutes: 0,
      createdAt: new Date().toISOString(),
    }
    tasks.value.unshift(task)
    if (!activeTaskId.value) activeTaskId.value = task.id
    return task
  }

  function toggleDone(id) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.done = !task.done
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
    if (activeTaskId.value === id) {
      activeTaskId.value = pendingTasks.value[0]?.id ?? null
    }
  }

  function setActive(id) {
    activeTaskId.value = id
  }

  function addFocusMinutes(id, minutes) {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.focusMinutes = (task.focusMinutes || 0) + minutes
  }

  return {
    tasks,
    activeTaskId,
    activeTask,
    pendingTasks,
    doneTasks,
    totalFocusMinutes,
    addTask,
    toggleDone,
    removeTask,
    setActive,
    addFocusMinutes,
  }
})
