export function formatClock(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function formatMinutes(totalMinutes) {
  if (totalMinutes < 60) return `${totalMinutes}m`
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  return m ? `${h}h ${m}m` : `${h}h`
}

export function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10)
}

export function lastNDays(n = 7) {
  const days = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(todayKey(d))
  }
  return days
}

export function dayLabel(dateKey) {
  const d = new Date(dateKey + 'T12:00:00')
  return d.toLocaleDateString(undefined, { weekday: 'short' })
}
