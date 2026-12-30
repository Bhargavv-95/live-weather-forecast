export function formatTemperature(value, unit = 'C') {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '—'
  const converted = unit === 'F' ? (Number(value) * 9) / 5 + 32 : Number(value)
  return `${Math.round(converted)}°`
}

export function formatHour(dateString, _timeZone, locale = 'en-US') {
  if (!dateString) return '—'
  try {
    const localWallTime = `${dateString.slice(0, 16)}:00Z`
    return new Intl.DateTimeFormat(locale, { hour: 'numeric', timeZone: 'UTC' }).format(new Date(localWallTime))
  } catch {
    return dateString.slice(11, 16)
  }
}

export function formatLocalDate(dateString, timeZone, locale = 'en-US', options = {}) {
  if (!dateString) return '—'
  try {
    const isLocalWallTime = typeof dateString === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(dateString) && !/[zZ]|[+-]\d{2}:?\d{2}$/.test(dateString)
    const value = isLocalWallTime ? new Date(`${dateString.slice(0, 16)}:00Z`) : new Date(dateString)
    return new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'long', day: 'numeric', ...options, timeZone: isLocalWallTime ? 'UTC' : timeZone }).format(value)
  } catch {
    return dateString
  }
}

export function formatCityLabel(city) {
  return [city.name, city.admin1, city.country].filter(Boolean).join(', ')
}

export function directionLabel(degrees) {
  if (degrees === null || degrees === undefined) return '—'
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(Number(degrees) / 45) % 8]
}

export function safeRead(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function safeWrite(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Storage can be disabled or full. */ }
}
