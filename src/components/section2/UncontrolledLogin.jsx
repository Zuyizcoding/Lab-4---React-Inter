import { useRef } from 'react'

const UncontrolledLogin = () => {
  const usernameRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const username = usernameRef.current?.value ?? ''

    if (!username.trim()) {
      alert('Please provide a username before submitting.')
      return
    }

    alert(`Logging in with username: ${username}`)
    event.target.reset()
    usernameRef.current?.focus()
  }

  return (
    <div className="card">
      <h3>UncontrolledLogin (useRef)</h3>
      <form className="stacked-form" onSubmit={handleSubmit}>
        <label htmlFor="uncontrolled-username">Username</label>
        <input
          id="uncontrolled-username"
          type="text"
          ref={usernameRef}
          placeholder="Type a username"
        />
        <button type="submit">Submit form</button>
      </form>
      <p className="hint">
        The input value lives in the DOM, not React state. useRef gives us direct
        access on submit.
      </p>
    </div>
  )
}

export default UncontrolledLogin


