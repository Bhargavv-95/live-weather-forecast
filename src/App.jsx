import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import Navbar from './components/Navbar'
import CurrentWeather from './components/CurrentWeather'
import WeatherDetails from './components/WeatherDetails'
import HourlyForecast from './components/HourlyForecast'
import WeeklyForecast from './components/WeeklyForecast'
import WeatherBackground from './components/WeatherBackground'
import WeatherSuggestions from './components/WeatherSuggestions'
import FavoriteCities from './components/FavoriteCities'
import CompareCities from './components/CompareCities'
import Footer from './components/Footer'
import { useWeather } from './hooks/useWeather'
import { defaultPlace } from './services/weatherApi'
import { safeRead, safeWrite } from './utils/helpers'
import { translations } from './utils/translations'
import './App.css'

const WeatherCharts = lazy(() => import('./components/WeatherCharts'))

function App() {
  const [place, setPlace] = useState(() => safeRead('skycast.place', defaultPlace))
  const [unit, setUnit] = useState(() => safeRead('skycast.unit', 'C'))
  const [theme, setTheme] = useState(() => safeRead('skycast.theme', 'light'))
  const [language, setLanguage] = useState(() => safeRead('skycast.language', 'en'))
  const [favorites, setFavorites] = useState(() => safeRead('skycast.favorites', []))
  const [recent, setRecent] = useState(() => safeRead('skycast.recent', []))
  const [locationMessage, setLocationMessage] = useState('')
  const { data, loading, error, updatedAt, refresh } = useWeather(place)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = language === 'te' ? 'te' : 'en'
  }, [theme, language])
  useEffect(() => { safeWrite('skycast.place', place) }, [place])
  useEffect(() => { safeWrite('skycast.unit', unit) }, [unit])
  useEffect(() => { safeWrite('skycast.theme', theme) }, [theme])
  useEffect(() => { safeWrite('skycast.language', language) }, [language])
  useEffect(() => { safeWrite('skycast.favorites', favorites) }, [favorites])
  useEffect(() => { safeWrite('skycast.recent', recent) }, [recent])

  const savedPlaces = useMemo(() => {
    const found = favorites.some((favorite) => favorite.id === place.id)
    return found ? favorites : [place, ...favorites]
  }, [favorites, place])

  const selectPlace = (nextPlace) => {
    setPlace(nextPlace)
    setRecent((items) => [nextPlace, ...items.filter((item) => item.id !== nextPlace.id)].slice(0, 5))
    setLocationMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleFavorite = () => setFavorites((items) => items.some((item) => item.id === place.id)
    ? items.filter((item) => item.id !== place.id)
    : [place, ...items])

  const locate = () => {
    setLocationMessage('')
    if (!navigator.geolocation) {
      setLocationMessage('Your browser does not support location services. You can still search for a city.')
      return
    }
    navigator.geolocation.getCurrentPosition((position) => {
      selectPlace({
        id: `gps-${position.coords.latitude.toFixed(3)}-${position.coords.longitude.toFixed(3)}`,
        name: 'Current location', admin1: 'GPS forecast', country: '', countryCode: '',
        latitude: position.coords.latitude, longitude: position.coords.longitude, timezone: 'auto',
      })
    }, (geoError) => {
      const explanation = geoError.code === geoError.PERMISSION_DENIED
        ? 'Location access was denied. Enable it in your browser settings or search for a city.'
        : geoError.code === geoError.TIMEOUT
          ? 'Your location could not be found in time. Please try again.'
          : 'Unable to access your location. Please search for a city instead.'
      setLocationMessage(explanation)
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 300000 })
  }

  const isFavorite = favorites.some((favorite) => favorite.id === place.id)
  return <div className="app-shell" id="top">
    <WeatherBackground code={data?.current?.weather_code} isDay={Boolean(data?.current?.is_day)} />
    <div className="app-content">
      <Navbar theme={theme} onTheme={() => setTheme((value) => value === 'light' ? 'dark' : 'light')} unit={unit} onUnit={() => setUnit((value) => value === 'C' ? 'F' : 'C')} language={language} onLanguage={() => setLanguage((value) => value === 'en' ? 'te' : 'en')} onRefresh={refresh} onSelect={selectPlace} refreshing={loading} recent={recent} t={t} />
      <main className="dashboard">
        <div className="welcome-row"><div><span className="welcome-eyebrow">YOUR PERSONAL WEATHER, AT A GLANCE</span><h2>Good day, wherever you are.</h2></div><button className="location-button" type="button" onClick={locate}><Navigation size={15} /> {t.currentLocation}</button></div>
        {locationMessage && <div className="location-notice" role="status"><MapPin size={16} />{locationMessage}<button type="button" aria-label="Dismiss message" onClick={() => setLocationMessage('')}>×</button></div>}
        <div className="primary-grid"><CurrentWeather place={place} data={data} unit={unit} favorite={isFavorite} onFavorite={toggleFavorite} onLocate={locate} loading={loading} t={t} updatedAt={updatedAt} error={error} onRetry={refresh} /><WeatherDetails data={data} unit={unit} t={t} /></div>
        <HourlyForecast data={data} unit={unit} t={t} />
        <div className="forecast-grid"><WeeklyForecast data={data} unit={unit} t={t} /><Suspense fallback={<section className="panel chart-loading" aria-label="Loading interactive chart"><div className="skeleton skeleton-line" /><div className="skeleton chart-skeleton" /></section>}><WeatherCharts data={data} unit={unit} /></Suspense></div>
        <WeatherSuggestions data={data} t={t} unit={unit} />
        <div className="bottom-grid"><FavoriteCities favorites={favorites} place={place} weather={data} unit={unit} onSelect={selectPlace} onRemove={(id) => setFavorites((items) => items.filter((item) => item.id !== id))} t={t} /><CompareCities cities={savedPlaces} unit={unit} t={t} /></div>
        <Footer />
      </main>
    </div>
  </div>
}

export default App
