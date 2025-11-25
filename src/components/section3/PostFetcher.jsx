import { useEffect, useState } from 'react'

const PostFetcher = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    const fetchPost = async () => {
      setLoading(true)
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts/1',
        )

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const payload = await response.json()

        if (!ignore) {
          setData(payload)
          setError(null)
        }
      } catch (err) {
        if (!ignore) {
          setError(err)
          setData(null)
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchPost()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <div className="card">
      <h3>PostFetcher (loading & error states)</h3>
      {loading && <div>Loading...</div>}
      {error && <div className="error">Error: {error.message}</div>}
      {data && (
        <>
          <h4>{data.title}</h4>
          <p>{data.body}</p>
        </>
      )}
    </div>
  )
}

export default PostFetcher


