import { Heart, MapPin, X } from 'lucide-react'
import { formatTemperature } from '../utils/helpers'
import { describeWeather, weatherSymbol } from '../utils/weatherCodes'

export default function FavoriteCities({ favorites, place, weather, unit, onSelect, onRemove, t }) {
  return <section className="panel side-panel"><div className="section-heading"><div><span className="section-kicker">YOUR SHORTLIST</span><h2>{t.favorites}</h2></div><Heart size={17} className="subtle-icon" /></div>{favorites.length === 0 ? <div className="empty-state">Tap the heart on a city forecast to keep it here.</div> : <div className="favorite-list">{favorites.map((city) => {
    const isCurrent = city.id === place.id
    const current = isCurrent ? weather?.current : null
    return <div className="favorite-row" key={city.id}><button type="button" className="favorite-select" onClick={() => onSelect(city)}><span className="favorite-weather">{current ? weatherSymbol(current.weather_code, Boolean(current.is_day)) : <MapPin size={17} />}</span><span className="favorite-name"><strong>{city.name}</strong><small>{city.admin1 || city.country}</small></span><span className="favorite-temp">{current ? formatTemperature(current.temperature_2m, unit) : isCurrent ? '—' : '·'}</span></button><button type="button" className="remove-favorite" aria-label={`${t.remove} ${city.name}`} title={`${t.remove} ${city.name}`} onClick={() => onRemove(city.id)}><X size={15} /></button>{current && <span className="sr-only">{describeWeather(current.weather_code)}</span>}</div>
  })}</div>}<p className="favorites-tip">{favorites.length ? 'Select a saved place to view its forecast.' : 'Your saved cities will appear here.'}</p></section>
}
