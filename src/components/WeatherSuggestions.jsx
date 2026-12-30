import { CloudSun, Droplets, Sun, Umbrella, Wind } from 'lucide-react'
import { formatHour, formatTemperature } from '../utils/helpers'

export default function WeatherSuggestions({ data, t, unit }) {
  const current = data?.current
  const hourly = data?.hourly
  if (!current || !hourly) return null
  const suggestions = []
  const next = hourly.time.findIndex((time) => time >= current.time.slice(0, 13))
  const rainWindow = hourly.precipitation_probability.slice(Math.max(next, 0), Math.max(next, 0) + 12)
  const maxRain = Math.max(0, ...rainWindow.filter(Number.isFinite))
  const peakUv = Math.max(current.uv_index || 0, ...hourly.uv_index.slice(Math.max(next, 0), Math.max(next, 0) + 6).filter(Number.isFinite))
  const afternoon = hourly.temperature_2m.slice(Math.max(next, 0), Math.max(next, 0) + 8).filter(Number.isFinite)
  const peakTemp = Math.max(...afternoon, current.temperature_2m)
  if (maxRain >= 45) suggestions.push({ icon: Umbrella, title: 'Keep an umbrella handy', body: `Rain chances reach ${maxRain}% in the next 12 hours.` })
  if (peakTemp >= 32) suggestions.push({ icon: Droplets, title: 'Stay hydrated', body: `Temperatures may reach ${formatTemperature(peakTemp, unit)} over the next few hours.` })
  if (peakUv >= 6) suggestions.push({ icon: Sun, title: 'Take sun protection', body: `The UV index is forecast to reach ${Math.round(peakUv)}; shade can help during midday.` })
  const dryHours = hourly.time.slice(Math.max(next, 0), Math.max(next, 0) + 12).map((time, idx) => ({ time, rain: hourly.precipitation_probability[Math.max(next, 0) + idx], wind: hourly.wind_speed_10m[Math.max(next, 0) + idx] })).filter((hour) => Number.isFinite(hour.rain) && Number.isFinite(hour.wind) && hour.rain < 25 && hour.wind < 30)
  const windowLabel = dryHours.length ? formatHour(dryHours[0].time, data.timezone) : null
  suggestions.push(windowLabel ? { icon: CloudSun, title: 'A good time to step out', body: `A drier, calmer window begins around ${windowLabel} local time.` } : { icon: Wind, title: 'Plan outdoor time flexibly', body: 'Check the hourly forecast for a calmer, drier window later today.' })
  if (!suggestions.length) suggestions.push({ icon: CloudSun, title: 'Comfortable conditions ahead', body: 'No strong rain or UV signals in the next few hours. Enjoy your day.' })
  return <section className="panel suggestions-panel"><div className="section-heading"><div><span className="section-kicker">A LITTLE FORECAST INSIGHT</span><h2>{t.suggestions}</h2></div><span className="forecast-note">Forecast-based suggestions · Not emergency guidance</span></div><div className="suggestion-cards">{suggestions.slice(0, 4).map(({ icon: Icon, title, body }) => <article className="suggestion-card" key={title}><span className="suggestion-icon"><Icon size={18} /></span><div><strong>{title}</strong><p>{body}</p></div></article>)}</div></section>
}
