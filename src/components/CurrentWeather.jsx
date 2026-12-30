import { motion } from 'framer-motion'
import { Heart, MapPin, Navigation, RefreshCw } from 'lucide-react'
import { describeWeather, weatherSymbol } from '../utils/weatherCodes'
import { formatLocalDate, formatTemperature } from '../utils/helpers'

export default function CurrentWeather({ place, data, unit, favorite, onFavorite, onLocate, loading, t, updatedAt, error, onRetry }) {
  const current = data?.current
  const daily = data?.daily
  const today = daily ? daily.time.indexOf(current?.time?.slice(0, 10)) : -1
  const high = today >= 0 ? daily.temperature_2m_max[today] : null
  const low = today >= 0 ? daily.temperature_2m_min[today] : null
  const condition = current ? describeWeather(current.weather_code) : ''
  const timeZone = data?.timezone || place.timezone
  const localNow = current?.time ? formatLocalDate(current.time, timeZone, undefined, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : ''

  return <section className="hero-card glass-card" aria-label="Current weather">
    <div className="hero-content">
      <div className="hero-location-row"><div><div className="eyebrow"><MapPin size={14} /> CURRENT CONDITIONS</div><h1>{place.name}{(place.country || place.countryCode) && <span className="country-code">{place.country || place.countryCode}</span>}</h1><p className="hero-date">{localNow || 'Local forecast'} {place.admin1 ? `· ${place.admin1}` : ''}</p></div><div className="hero-tools"><button className="hero-tool" type="button" onClick={onFavorite} aria-label={favorite ? 'Remove from favorites' : t.addFavorite} title={favorite ? 'Remove from favorites' : 'Add to favorites'}><Heart size={19} fill={favorite ? 'currentColor' : 'none'} /></button><button className="hero-tool" type="button" onClick={onLocate} aria-label={t.currentLocation} title={t.currentLocation}><Navigation size={18} /></button></div></div>
      {error ? <div className="weather-error" role="alert"><strong>Forecast unavailable</strong><p>{error}</p><button type="button" onClick={onRetry}>{t.retry}</button></div> : loading && !current ? <div className="hero-loading"><div className="skeleton skeleton-temp" /><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line short" /></div> : current ? <div className="hero-main">
        <div className="temperature-block"><motion.div className="weather-emoji hero-emoji" key={current.weather_code} initial={{ scale: 0.75, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 140 }}>{weatherSymbol(current.weather_code, Boolean(current.is_day))}</motion.div><div><div className="big-temp">{formatTemperature(current.temperature_2m, unit)}<span className="temp-unit">{unit}</span></div><div className="condition-name">{condition}</div></div></div>
        <div className="hero-divider" />
        <div className="feels-block"><span>{t.feelsLike}</span><strong>{formatTemperature(current.apparent_temperature, unit)}</strong><div className="high-low"><span>{t.high} <b>{formatTemperature(high, unit)}</b></span><span>{t.low} <b>{formatTemperature(low, unit)}</b></span></div></div>
        <div className="hero-update"><RefreshCw size={13} /> Updated {updatedAt ? formatLocalDate(updatedAt.toISOString(), timeZone, undefined, { hour: 'numeric', minute: '2-digit' }) : '—'}</div>
      </div> : null}
    </div>
    <div className="hero-footer"><span><span className="live-dot" /> Live local forecast</span><span>{data?.timezone_abbreviation || ''}</span></div>
  </section>
}
