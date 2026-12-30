import { useState } from 'react'
import { ArrowLeftRight, CloudSun } from 'lucide-react'
import { fetchForecast } from '../services/weatherApi'
import { formatTemperature } from '../utils/helpers'
import { describeWeather, weatherSymbol } from '../utils/weatherCodes'

export default function CompareCities({ cities, unit, t }) {
  const options = cities.length ? cities : []
  const [left, setLeft] = useState(options[0]?.id || '')
  const [right, setRight] = useState(options[1]?.id || '')
  const [comparison, setComparison] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const selectedLeft = options.some((city) => city.id === left) ? left : options[0]?.id || ''
  const selectedRight = options.some((city) => city.id === right) ? right : options[1]?.id || options[0]?.id || ''
  const compare = async () => {
    const first = options.find((city) => city.id === selectedLeft)
    const second = options.find((city) => city.id === selectedRight)
    if (!first || !second) return
    setLoading(true); setError('')
    try {
      const [a, b] = await Promise.all([fetchForecast(first), fetchForecast(second)])
      setComparison([{ place: first, data: a }, { place: second, data: b }])
    } catch { setError('Could not load both forecasts. Check your connection and try again.') }
    finally { setLoading(false) }
  }
  return <section className="panel side-panel compare-panel"><div className="section-heading"><div><span className="section-kicker">SIDE BY SIDE</span><h2>{t.compare}</h2></div><ArrowLeftRight size={17} className="subtle-icon" /></div>{options.length < 2 ? <div className="empty-state">Save at least two cities as favorites to compare their weather.</div> : <><div className="compare-selectors"><label><span>City one</span><select value={selectedLeft} onChange={(event) => setLeft(event.target.value)}>{options.map((city) => <option key={city.id} value={city.id}>{city.name}</option>)}</select></label><span className="compare-vs">VS</span><label><span>City two</span><select value={selectedRight} onChange={(event) => setRight(event.target.value)}>{options.map((city) => <option key={city.id} value={city.id}>{city.name}</option>)}</select></label></div><button type="button" className="compare-button" onClick={compare} disabled={loading || !selectedLeft || !selectedRight}>{loading ? 'Comparing…' : 'Compare forecasts'} <ArrowLeftRight size={15} /></button>{error && <p className="inline-error" role="alert">{error}</p>}{comparison && <div className="compare-results">{comparison.map(({ place, data }) => <div className="compare-result" key={place.id}><span>{weatherSymbol(data.current.weather_code, Boolean(data.current.is_day))}</span><strong>{formatTemperature(data.current.temperature_2m, unit)}</strong><small>{place.name} · {describeWeather(data.current.weather_code)}</small></div>)}</div>}</>}<p className="compare-footnote"><CloudSun size={13} /> Uses live Open-Meteo forecast data</p></section>
}
