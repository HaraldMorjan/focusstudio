# Focus Studio

A Pomodoro timer with task tracking and focus analytics — built to showcase **Vue 3** patterns in a real, polished product UI.

![Vue 3](https://img.shields.io/badge/Vue-3-42b883)
![Pinia](https://img.shields.io/badge/Pinia-state-yellowgreen)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## Features

- **Pomodoro timer** — focus, short break, and long break modes with animated progress ring
- **Task board** — link focus sessions to tasks; track minutes per task
- **Analytics** — today / week stats, streak, 7-day bar chart, session history
- **Settings** — custom durations, auto-start, sound, light/dark theme
- **Keyboard shortcuts** — `Space`, `R`, `1`/`2`/`3`, `Shift+S`, `Esc`
- **Persistence** — all data saved to `localStorage` via VueUse
- **Live tab title** — countdown in the browser tab while running

## Stack

| Layer | Tech |
|-------|------|
| UI | Vue 3 (Composition API, `<script setup>`) |
| State | Pinia |
| Utilities | VueUse (`useLocalStorage`, `useIntervalFn`, `useDocumentTitle`) |
| Styling | Tailwind CSS v4 |
| Build | Vite |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   # production build
npm run preview # preview production build
```

## Project structure

```
src/
  components/     # Timer, tasks, stats, settings
  composables/    # Keyboard shortcuts
  stores/         # Pinia: timer, tasks, sessions, settings
  utils/          # Time formatting helpers
```

## Vue highlights (portfolio talking points)

- **Reactive timer** with `useIntervalFn` and computed progress
- **Pinia stores** with clear separation: timer logic vs. tasks vs. analytics
- **Vue transitions** on tasks and modals
- **`Teleport`** for the settings dialog
- **`watchEffect`** for theme class on `<html>`
- **No UI framework** — custom SVG chart and timer ring

## License

MIT
