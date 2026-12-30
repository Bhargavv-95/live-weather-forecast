import { ExternalLink } from 'lucide-react'

export default function Footer() {
  return <footer className="footer"><div className="footer-brand"><span className="footer-dot" /> Weather, made clear.</div><p>Forecast data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo <ExternalLink size={11} /></a> · Geocoding data by <a href="https://www.geonames.org/" target="_blank" rel="noreferrer">GeoNames <ExternalLink size={11} /></a></p><span>Forecasts are informational and not official emergency warnings.</span></footer>
}
