import { useState } from 'react'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSending(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (res.ok) return onLogin(data)
      setError(data.error)
    } catch {
      setError('Cannot reach the server. Please try again.')
    }
    setSending(false)
  }

  return (
    <main className="page">
      <form className="card" onSubmit={handleSubmit}>
        <h1>CampusOS</h1>
        <p>Sign in to your account</p>
        <label>
          Email
          <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={sending}>{sending ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </main>
  )
}
