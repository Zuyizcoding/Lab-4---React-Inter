import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate = useNavigate()

  return (
    <section className="page-card">
      <h2>About this Lab</h2>
      <p>
        Section 5 demonstrates React Router v6/v7 concepts: nested routes,
        dynamic params, and client-side navigation helpers.
      </p>
      <p>
        Use the button below to navigate back to the login (/) page using the
        imperative <code>useNavigate</code> hook.
      </p>

      <button onClick={() => navigate('/')}>Back to Login</button>
    </section>
  )
}

export default About


