import { Cloud, Compass, Droplets, Eye, Gauge, Sun, Sunrise, Sunset, ThermometerSun, Wind } from 'lucide-react'
import { directionLabel, formatTemperature } from '../utils/helpers'

function Detail({ icon: Icon, label, value, sub }) { return <div className="detail-tile"><div className="detail-icon"><Icon size={17} /></div><div className="detail-copy"><span>{label}</span><strong>{value ?? '—'}</strong>{sub && <small>{sub}</small>}</div></div> }

export default function WeatherDetails({ data, unit, t }) {
  const current = data?.current
  const daily = data?.daily
  const today = daily?.time.indexOf(current?.time?.slice(0, 10)) ?? -1
  const hourly = data?.hourly
  const currentHour = hourly?.time.findIndex((time) => time >= (current?.time?.slice(0, 13) || '')) ?? -1
  const precipitationChance = currentHour >= 0 ? hourly.precipitation_probability[currentHour] : null
  const time = (value) => value ? value.slice(11, 16) : '—'
  const items = [
    [ThermometerSun, t.feelsLike, formatTemperature(current?.apparent_temperature, unit), 'RealFeel temperature'],
    [Droplets, t.humidity, current?.relative_humidity_2m != null ? `${current.relative_humidity_2m}%` : '—', 'Relative humidity'],
    [Wind, t.wind, current?.wind_speed_10m != null ? `${Math.round(current.wind_speed_10m)} km/h` : '—', current?.wind_direction_10m != null ? `${directionLabel(current.wind_direction_10m)} · ${Math.round(current.wind_direction_10m)}°` : ''],
    [Gauge, t.pressure, current?.pressure_msl != null ? `${Math.round(current.pressure_msl)} hPa` : '—', 'Sea-level pressure'],
    [Eye, t.visibility, current?.visibility != null ? `${(current.visibility / 1000).toFixed(1)} km` : '—', 'Viewing distance'],
    [Sun, t.uv, current?.uv_index != null ? `${Math.round(current.uv_index)} / 11` : '—', 'UV index'],
    [Cloud, t.clouds, current?.cloud_cover != null ? `${current.cloud_cover}%` : '—', 'Sky coverage'],
    [Droplets, t.precipitation, precipitationChance != null ? `${precipitationChance}%` : '—', current?.precipitation != null ? `${current.precipitation} mm currently` : 'Current-hour probability'],
    [Sunrise, t.sunrise, today >= 0 ? time(daily.sunrise[today]) : '—', 'Local time'],
    [Sunset, t.sunset, today >= 0 ? time(daily.sunset[today]) : '—', 'Local time'],
    [Compass, 'Wind direction', current?.wind_direction_10m != null ? `${Math.round(current.wind_direction_10m)}°` : '—', 'Compass bearing'],
    [Sun, 'Daylight', current?.is_day != null ? (current.is_day ? 'Daytime' : 'Nighttime') : '—', 'Local conditions'],
  ]
  return <section className="panel" aria-label={t.details}><div className="section-heading"><div><span className="section-kicker">AT A GLANCE</span><h2>{t.details}</h2></div></div><div className="details-grid">{items.map(([icon, label, value, sub]) => <Detail key={label} icon={icon} label={label} value={value} sub={sub} />)}</div></section>
}
