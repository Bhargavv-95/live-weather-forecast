import { Droplets, Wind } from 'lucide-react'
import { describeWeather, weatherSymbol } from '../utils/weatherCodes'
import { formatTemperature } from '../utils/helpers'

export default function WeeklyForecast({ data, unit, t }) {
  const daily = data?.daily
  if (!daily) return null
  const locale = data.timezone?.startsWith('Asia/Kolkata') ? 'en-IN' : 'en-US'
  return (
    <section className="panel">
      <div className="section-heading">
        <div><span className="section-kicker">PLAN AHEAD</span><h2>{t.weekly}</h2></div>
        <span className="heading-note">Next 7 days</span>
      </div>
      <div className="weekly-list">{daily.time.map((date, index) => {
    const day = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
    const dayDate = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))
    const rainChance = daily.precipitation_probability_max[index]
    const windSpeed = daily.wind_speed_10m_max[index]
    const minimum = daily.temperature_2m_min[index]
    const maximum = daily.temperature_2m_max[index]
    const rangeWidth = minimum != null && maximum != null
      ? `${Math.min(Math.max((maximum - minimum) * 2, 12), 100)}%`
      : '0%'
    const rangeLeft = minimum != null ? `${Math.min(Math.max((minimum + 10) * 2, 0), 70)}%` : '0%'
    return (
      <div className="week-row" key={date}>
        <div className="week-day"><strong>{index === 0 ? 'Today' : day}</strong><span>{dayDate}</span></div>
        <span className="week-icon" title={describeWeather(daily.weather_code[index])}>{weatherSymbol(daily.weather_code[index])}</span>
        <span className="week-condition">{describeWeather(daily.weather_code[index])}</span>
        <span className="week-rain"><Droplets size={13} /> {rainChance == null ? '—' : `${rainChance}%`}</span>
        <span className="week-wind"><Wind size={13} /> {windSpeed == null ? '—' : Math.round(windSpeed)} {windSpeed == null ? null : <small>km/h</small>}</span>
        <div className="week-temps">
          <span>{formatTemperature(minimum, unit)}</span>
          <div className="temp-track"><i style={{ left: rangeLeft, width: rangeWidth }} /></div>
          <strong>{formatTemperature(maximum, unit)}</strong>
        </div>
      </div>
    )
  })}</div>
    </section>
  )
}
