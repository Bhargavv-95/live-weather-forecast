const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

async function getJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Weather service returned ${response.status}. Please try again.`)
  return response.json()
}

export async function searchCities(query, signal) {
  const params = new URLSearchParams({ name: query.trim(), count: '7', language: 'en', format: 'json' })
  const data = await getJson(`${GEOCODING_URL}?${params}`, signal)
  return (data.results || []).map((place) => ({
    id: `${place.id ?? place.name}-${place.latitude}-${place.longitude}`,
    name: place.name,
    admin1: place.admin1 || '',
    country: place.country || '',
    countryCode: place.country_code || '',
    latitude: place.latitude,
    longitude: place.longitude,
    timezone: place.timezone || 'auto',
  }))
}

export async function fetchForecast(place, signal) {
  const params = new URLSearchParams({
    latitude: String(place.latitude),
    longitude: String(place.longitude),
    timezone: 'auto',
    forecast_days: '7',
    current: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature', 'is_day', 'precipitation',
      'weather_code', 'cloud_cover', 'pressure_msl', 'wind_speed_10m', 'wind_direction_10m', 'visibility', 'uv_index',
    ].join(','),
    hourly: [
      'temperature_2m', 'precipitation_probability', 'weather_code', 'relative_humidity_2m', 'wind_speed_10m', 'uv_index',
    ].join(','),
    daily: [
      'weather_code', 'temperature_2m_max', 'temperature_2m_min', 'precipitation_probability_max',
      'wind_speed_10m_max', 'sunrise', 'sunset',
    ].join(','),
  })
  return getJson(`${FORECAST_URL}?${params}`, signal)
}

export const defaultPlace = {
  id: 'rajampet-default', name: 'Rajampet', admin1: 'Andhra Pradesh', country: 'India', countryCode: 'IN',
  latitude: 14.195, longitude: 79.16, timezone: 'Asia/Kolkata',
}
