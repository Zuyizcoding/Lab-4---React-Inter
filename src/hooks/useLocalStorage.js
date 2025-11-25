import { useState } from 'react'

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error('Failed to read from localStorage', error)
      return initialValue
    }
  })

  const setValue = (valueOrUpdater) => {
    setStoredValue((prev) => {
      const value =
        typeof valueOrUpdater === 'function'
          ? valueOrUpdater(prev)
          : valueOrUpdater

      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error('Failed to write to localStorage', error)
      }

      return value
    })
  }

  return [storedValue, setValue]
}

