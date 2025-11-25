import { Link, useParams } from 'react-router-dom'

const UserProfile = () => {
  const { userId } = useParams()

  return (
    <section className="page-card">
      <h2>User Profile</h2>
      <p>
        Dynamic route parameter from URL:{' '}
        <span className="mono">/users/{userId}</span>
      </p>
      <p>
        This mirrors the requirement from Section 5.2 – the route reads
        <code>userId</code> via <code>useParams</code> and renders it.
      </p>
      <Link className="pill" to="/users/987">Go to user 987</Link>
    </section>
  )
}

export default UserProfile


