import { useParams } from 'react-router-dom'
import { useFetch } from '../../hooks/useFetch.js'

const PostDetail = () => {
  const { postId } = useParams()
  const { data, loading, error, refetch } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
  )

  return (
    <section className="dashboard-section">
      <div className="section-header">
        <h3>Post detail #{postId}</h3>
        <button className="pill" onClick={refetch}>
          Refresh
        </button>
      </div>

      {loading && <p>Loading post...</p>}
      {error && <p className="error">Error: {error.message}</p>}
      {data && (
        <article className="post-detail">
          <h4>{data.title}</h4>
          <p>{data.body}</p>
        </article>
      )}
    </section>
  )
}

export default PostDetail


