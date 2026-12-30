export function describeWeather(code = 0) {
  if (code === null || code === undefined) return 'Conditions unavailable'
  if (code === 0) return 'Clear sky'
  if ([1, 2].includes(code)) return code === 1 ? 'Mainly clear' : 'Partly cloudy'
  if (code === 3) return 'Overcast'
  if ([45, 48].includes(code)) return 'Foggy'
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle'
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain showers'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snowfall'
  if ([95, 96, 99].includes(code)) return 'Thunderstorms'
  return 'Variable conditions'
}

export function weatherSymbol(code = 0, isDay = true) {
  if (code === null || code === undefined) return '—'
  if ([95, 96, 99].includes(code)) return '⛈️'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️'
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return '🌧️'
  if ([51, 53, 55, 56, 57].includes(code)) return '🌦️'
  if ([45, 48].includes(code)) return '🌫️'
  if (code === 0) return isDay ? '☀️' : '🌙'
  if (code === 1) return isDay ? '🌤️' : '☁️'
  if (code === 2) return isDay ? '⛅' : '☁️'
  return '☁️'
}

export function weatherMood(code = 0, isDay = true) {
  if ([95, 96, 99].includes(code) || [61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rainy'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snowy'
  if (!isDay) return 'night'
  if (code === 0 || code === 1) return 'sunny'
  return 'cloudy'
}
