import { Droplets } from 'lucide-react'
import { describeWeather, weatherSymbol } from '../utils/weatherCodes'
import { formatHour, formatTemperature } from '../utils/helpers'

export default function HourlyForecast({ data, unit, t }) {
  const hourly = data?.hourly
  if (!hourly || !data.current) return null
  const start = Math.max(0, hourly.time.findIndex((time) => time >= data.current.time.slice(0, 13)))
  const hours = hourly.time.slice(start, start + 24)
  return <section className="panel"><div className="section-heading"><div><span className="section-kicker">UP NEXT</span><h2>{t.hourly}</h2></div><span className="heading-note">Your local time</span></div><div className="hourly-scroll" tabIndex="0" aria-label="Hourly forecast, scroll horizontally">{hours.map((time, index) => {
    const i = start + index
    const now = i === start
    const rainChance = hourly.precipitation_probability[i]
    return <div className={`hour-card ${now ? 'hour-current' : ''}`} key={time}><span className="hour-time">{now ? 'Now' : formatHour(time, data.timezone)}</span><span className="hour-icon" title={describeWeather(hourly.weather_code[i])}>{weatherSymbol(hourly.weather_code[i])}</span><strong>{formatTemperature(hourly.temperature_2m[i], unit)}</strong><span className="hour-rain"><Droplets size={11} />{rainChance == null ? '—' : `${rainChance}%`}</span></div>
  })}</div></section>
}
