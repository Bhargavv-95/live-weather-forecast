import { useCallback, useEffect, useState } from 'react'
import { fetchForecast } from '../services/weatherApi'

export function useWeather(place) {
  const [result, setResult] = useState({ requestKey: null, data: null, error: '' })
  const [updatedAt, setUpdatedAt] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const refresh = useCallback(() => setRefreshKey((key) => key + 1), [])
  const requestKey = `${place?.id}:${refreshKey}`

  useEffect(() => {
    if (!place) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      fetchForecast(place, controller.signal)
        .then((forecast) => {
          setResult({ requestKey, data: forecast, error: '' })
          setUpdatedAt(new Date())
        })
        .catch((cause) => {
          if (cause.name !== 'AbortError') setResult({ requestKey, data: null, error: cause.message || 'Unable to load weather. Check your connection and retry.' })
        })
    }, 0)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [place, requestKey])

  useEffect(() => {
    const timer = window.setInterval(refresh, 15 * 60 * 1000)
    return () => window.clearInterval(timer)
  }, [refresh])

  const currentResult = result.requestKey === requestKey
  return { data: currentResult ? result.data : null, loading: !currentResult, error: currentResult ? result.error : '', updatedAt, refresh }
}
