import { useEffect, useState } from 'react'

const ScenarioC = () => {
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    const fetchUser = async () => {
      setStatus('loading')
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
        )

        if (!response.ok) {
          throw new Error(`Unable to fetch user ${userId}`)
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
  }, [userId])

  return (
    <div className="card">
      <h3>Scenario C – Fetch when userId changes</h3>
      <p>Dependency array: [userId].</p>
      <div className="button-row">
        {[1, 2, 3].map((id) => (
          <button
            key={id}
            className={id === userId ? 'pill active' : 'pill'}
            onClick={() => setUserId(id)}
          >
            Load user {id}
          </button>
        ))}
      </div>
      {status === 'loading' && <p>Fetching user {userId}...</p>}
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

export default ScenarioC


