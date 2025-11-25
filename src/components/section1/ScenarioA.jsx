import { useEffect, useState } from 'react'

const ScenarioA = () => {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    const fetchUser = async () => {
      setStatus('loading')
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users/1',
        )

        if (!response.ok) {
          throw new Error('Unable to fetch the demo user')
        }

        const result = await response.json()

        if (!ignore) {
          setUser(result)
          setError(null)
          setStatus('success')
        }
      } catch (err) {
        if (!ignore) {
          setError(err)
          setUser(null)
          setStatus('error')
        }
      }
    }

    fetchUser()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <div className="card">
      <h3>Scenario A – Fetch on mount</h3>
      <p>Dependency array: [] (runs once when the component mounts).</p>
      {status === 'loading' && <p>Loading user...</p>}
      {error && <p className="error">Error: {error.message}</p>}
      {user && (
        <ul>
          <li>Name: {user.name}</li>
          <li>Email: {user.email}</li>
          <li>Company: {user.company.name}</li>
        </ul>
      )}
    </div>
  )
}

export default ScenarioA

