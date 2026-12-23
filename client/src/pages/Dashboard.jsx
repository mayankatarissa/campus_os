import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard({ user, onLogout }) {
  const [error, setError] = useState('')

  const isSuperadmin = user.roles.some((r) => r.role === 'superadmin')

  async function handleLogout() {
    setError('')
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      if (res.ok) return onLogout()
    } catch {
      // The message below covers this case too
    }
    setError('Could not sign out. Please try again.')
  }

  return (
    <main className="page">
      <div className="card">
        <h1>Welcome, {user.name}</h1>
        <p>Your role: {user.roles.map((r) => r.role).join(', ')}</p>
        {isSuperadmin && <p><Link to="/schools">Manage organizations and schools</Link></p>}
        {error && <p className="error" role="alert">{error}</p>}
        <button onClick={handleLogout}>Sign out</button>
      </div>
    </main>
  )
}
