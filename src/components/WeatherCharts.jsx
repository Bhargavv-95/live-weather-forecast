import { useMemo, useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatHour } from '../utils/helpers'

const chartKeys = [
  { id: 'temperature', label: 'Temperature', key: 'temperature', color: '#f39b5a', unit: '°' },
  { id: 'rain', label: 'Rain chance', key: 'rain', color: '#688ef5', unit: '%' },
  { id: 'humidity', label: 'Humidity', key: 'humidity', color: '#49b8a5', unit: '%' },
  { id: 'wind', label: 'Wind speed', key: 'wind', color: '#9871d9', unit: ' km/h' },
]

export default function WeatherCharts({ data, unit }) {
  const [active, setActive] = useState('temperature')
  const hourly = data?.hourly
  const config = chartKeys.find((item) => item.id === active)
  const points = useMemo(() => {
    if (!hourly || !data?.current) return []
    const start = Math.max(0, hourly.time.findIndex((value) => value >= data.current.time.slice(0, 13)))
    return hourly.time.slice(start, start + 24).map((time, idx) => {
      const i = start + idx
      let value = hourly[config.key === 'temperature' ? 'temperature_2m' : config.key === 'rain' ? 'precipitation_probability' : config.key === 'humidity' ? 'relative_humidity_2m' : 'wind_speed_10m']?.[i]
      if (config.key === 'temperature' && unit === 'F') value = value * 9 / 5 + 32
      return { time, label: formatHour(time, data.timezone), value: Number.isFinite(value) ? Math.round(value) : null }
    })
  }, [hourly, data, config, unit])
  if (!hourly) return null
  return <section className="panel chart-panel"><div className="section-heading chart-heading"><div><span className="section-kicker">THE NEXT 24 HOURS</span><h2>Forecast trends</h2></div><div className="chart-tabs" role="tablist" aria-label="Select chart metric">{chartKeys.map((item) => <button role="tab" aria-selected={active === item.id} type="button" key={item.id} className={active === item.id ? 'active' : ''} onClick={() => setActive(item.id)}>{item.label}</button>)}</div></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={points} margin={{ top: 18, right: 12, left: -18, bottom: 0 }}><defs><linearGradient id="weatherChartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={config.color} stopOpacity={0.25} /><stop offset="95%" stopColor={config.color} stopOpacity={0.01} /></linearGradient></defs><CartesianGrid stroke="var(--chart-grid)" strokeDasharray="4 6" vertical={false} /><XAxis dataKey="label" tick={{ fill: 'var(--muted)', fontSize: 11 }} tickLine={false} axisLine={false} interval={3} /><YAxis tick={{ fill: 'var(--muted)', fontSize: 11 }} tickLine={false} axisLine={false} unit={config.unit} width={42} /><Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, color: 'var(--text)' }} formatter={(value) => [`${value}${config.unit}`, config.label]} labelFormatter={(label) => `At ${label}`} /><Area type="monotone" dataKey="value" stroke={config.color} strokeWidth={3} fill="url(#weatherChartFill)" activeDot={{ r: 5, strokeWidth: 0 }} connectNulls /></AreaChart></ResponsiveContainer></div></section>
}
