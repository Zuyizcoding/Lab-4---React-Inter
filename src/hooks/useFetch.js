import { useCallback, useEffect, useState } from 'react'

export const useFetch = (url, options) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const serializedOptions = JSON.stringify(options ?? {})

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    let requestInit = {}
    try {
      requestInit = JSON.parse(serializedOptions)
    } catch (err) {
      console.error('Failed to parse fetch options', err)
    }

    try {
      const response = await fetch(url, requestInit)

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const payload = await response.json()
      setData(payload)
    } catch (err) {
      setError(err)
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [url, serializedOptions])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}

