import { useState } from 'react'
import { login } from '../api/login'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    try {
      const result = await login({ email, password })
      setMessage(result.message)
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" aria-label="login form">
      <h3>Exercise 4.1 — Integration Testable Login</h3>
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="user@example.com"
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••"
        />
      </label>
      <button type="submit">Submit</button>
      {message && <p role="alert">{message}</p>}
    </form>
  )
}

