import { useEffect, useRef, useState } from 'react'
import { MapPin, Search, X } from 'lucide-react'
import { searchCities } from '../services/weatherApi'

export default function SearchBar({ onSelect, placeholder, recent = [] }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const [message, setMessage] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    if (query.trim().length < 2) return undefined
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      setSearching(true)
      searchCities(query, controller.signal)
        .then((places) => { setResults(places); setMessage(places.length ? '' : 'No cities found. Try another spelling.') })
        .catch((error) => { if (error.name !== 'AbortError') setMessage('Search is unavailable right now.') })
        .finally(() => { if (!controller.signal.aborted) setSearching(false) })
    }, 280)
    return () => { window.clearTimeout(timer); controller.abort() }
  }, [query])

  useEffect(() => {
    const close = (event) => { if (!ref.current?.contains(event.target)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [])

  const choose = (place) => { onSelect(place); setQuery(''); setOpen(false); setResults([]); setMessage('') }
  return (
    <div className="search-wrap" ref={ref}>
      <label className="sr-only" htmlFor="city-search">Search city</label>
      <Search size={17} className="search-icon" aria-hidden="true" />
      <input id="city-search" value={query} onChange={(event) => { const value = event.target.value; setQuery(value); if (value.trim().length < 2) { setResults([]); setMessage('') }; setOpen(true) }} onFocus={() => setOpen(true)} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); if (event.key === 'Enter' && results[0]) choose(results[0]) }} placeholder={placeholder} autoComplete="off" role="combobox" aria-expanded={open && Boolean(query)} aria-controls="city-results" />
      {query && <button className="clear-search" type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}
      {open && query.trim().length >= 2 && <div className="suggestions" id="city-results" role="listbox">
        {searching && <div className="suggestion-hint">Searching worldwide…</div>}
        {results.map((place) => <button type="button" role="option" className="suggestion-item" key={place.id} onClick={() => choose(place)}><span className="suggestion-pin"><MapPin size={15} /></span><span><strong>{place.name}</strong><small>{[place.admin1, place.country].filter(Boolean).join(', ')}</small></span></button>)}
        {!searching && message && <div className="suggestion-hint">{message}</div>}
      </div>}
      {!query && open && recent.length > 0 && <div className="suggestions recent-suggestions"><div className="suggestion-hint">Recent searches</div>{recent.map((place) => <button className="suggestion-item" type="button" key={place.id} onClick={() => choose(place)}><span className="suggestion-pin"><MapPin size={15} /></span><span><strong>{place.name}</strong><small>{[place.admin1, place.country].filter(Boolean).join(', ')}</small></span></button>)}</div>}
    </div>
  )
}
