import { Link } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch.js'

const DashboardHome = () => {
  const { data, loading, error, refetch } = useFetch(
    'https://jsonplaceholder.typicode.com/posts',
  )

  return (
    <section className="dashboard-section">
      <div className="section-header">
        <h3>Latest posts</h3>
        <button className="pill" onClick={refetch}>
          Refetch
        </button>
      </div>

      {loading && <p>Loading posts...</p>}
      {error && <p className="error">Error: {error.message}</p>}
      {data && (
        <ul className="post-list">
          {data.slice(0, 10).map((post) => (
            <li key={post.id}>
              <Link to={`/dashboard/post/${post.id}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default DashboardHome


