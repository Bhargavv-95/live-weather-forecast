import { CloudSun, Languages, Moon, RefreshCw, Sun } from 'lucide-react'
import SearchBar from './SearchBar'

export default function Navbar({ theme, onTheme, unit, onUnit, language, onLanguage, onRefresh, onSelect, refreshing, recent, t }) {
  return <header className="topbar">
    <a href="#top" className="brand" aria-label="Live Weather Forecast home"><span className="brand-mark"><CloudSun size={23} /></span><span>sky<span className="brand-light">cast</span><small>WEATHER, MADE CLEAR</small></span></a>
    <SearchBar onSelect={onSelect} placeholder={t.search} recent={recent} />
    <div className="header-actions">
      <button className="icon-action refresh-action" type="button" onClick={onRefresh} aria-label="Refresh weather" title="Refresh weather"><RefreshCw size={17} className={refreshing ? 'spin' : ''} /><span>Refresh</span></button>
      <button className="unit-toggle" type="button" onClick={onUnit} aria-label={`Switch to degrees ${unit === 'C' ? 'Fahrenheit' : 'Celsius'}`}><span className={unit === 'C' ? 'selected' : ''}>°C</span><span className={unit === 'F' ? 'selected' : ''}>°F</span></button>
      <button className="icon-action compact-action" type="button" onClick={onLanguage} aria-label="Switch language"><Languages size={17} /><span>{language === 'en' ? 'EN' : 'తె'}</span></button>
      <button className="theme-button" type="button" onClick={onTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title="Change appearance">{theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}</button>
    </div>
  </header>
}
