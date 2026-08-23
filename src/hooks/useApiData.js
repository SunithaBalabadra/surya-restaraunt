import { useEffect, useState } from 'react'

/**
 * Fetches from the API, but falls back to local static data if the
 * backend isn't running or the request fails — so the site still
 * demos correctly stand-alone (frontend only).
 */
export function useApiData(fetchFn, fallbackData) {
  const [data, setData] = useState(fallbackData)
  const [source, setSource] = useState('fallback') // 'api' | 'fallback'
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    fetchFn()
      .then((result) => {
        if (!cancelled) {
          setData(result)
          setSource('api')
        }
      })
      .catch(() => {
        if (!cancelled) {
          setData(fallbackData)
          setSource('fallback')
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { data, source, isLoading }
}
