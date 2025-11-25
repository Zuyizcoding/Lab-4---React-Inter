import { useState } from 'react'

const ControlledSignup = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('ControlledSignup data:', formData)
    alert(`Submitted form data:\n${JSON.stringify(formData, null, 2)}`)
  }

  return (
    <div className="card">
      <h3>ControlledSignup (single state object)</h3>
      <form className="stacked-form" onSubmit={handleSubmit}>
        <label htmlFor="signup-email">Email</label>
        <input
          id="signup-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="email@example.com"
          required
        />

        <label htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Sign up</button>
      </form>

      <pre className="preview">{JSON.stringify(formData, null, 2)}</pre>
    </div>
  )
}

export default ControlledSignup


