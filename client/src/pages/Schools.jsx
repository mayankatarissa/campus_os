import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

async function api(path, body) {
  const options = body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }
  const res = await fetch(path, options)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
  return data
}

export default function Schools() {
  const [organizations, setOrganizations] = useState([])
  const [schools, setSchools] = useState([])
  const [orgName, setOrgName] = useState('')
  const [schoolName, setSchoolName] = useState('')
  const [organizationId, setOrganizationId] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    Promise.all([api('/api/organizations'), api('/api/schools')])
      .then(([orgs, list]) => {
        setOrganizations(orgs)
        setSchools(list)
      })
      .catch((err) => setError(err.message))
  }, [])

  async function save(action) {
    setError('')
    setSaving(true)
    try {
      await action()
    } catch (err) {
      setError(err.message)
    }
    setSaving(false)
  }

  function addOrganization(event) {
    event.preventDefault()
    save(async () => {
      const added = await api('/api/organizations', { name: orgName })
      setOrganizations([...organizations, added])
      setOrganizationId(String(added.id))
      setOrgName('')
    })
  }

  function addSchool(event) {
    event.preventDefault()
    save(async () => {
      const added = await api('/api/schools', { name: schoolName, organizationId })
      setSchools([...schools, added])
      setSchoolName('')
    })
  }

  return (
    <main className="page">
      <div className="card">
        <Link to="/dashboard">Back to dashboard</Link>
        {error && <p className="error" role="alert">{error}</p>}

        <h2>Add organization</h2>
        <form onSubmit={addOrganization}>
          <label>
            Organization name
            <input required maxLength={150} value={orgName} onChange={(e) => setOrgName(e.target.value)} />
          </label>
          <button disabled={saving}>Add organization</button>
        </form>

        <h2>Add school</h2>
        <form onSubmit={addSchool}>
          <label>
            Organization
            <select required value={organizationId} onChange={(e) => setOrganizationId(e.target.value)}>
              <option value="">Choose one</option>
              {organizations.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          </label>
          <label>
            School name
            <input required maxLength={150} value={schoolName} onChange={(e) => setSchoolName(e.target.value)} />
          </label>
          <button disabled={saving}>Add school</button>
        </form>

        <h2>Schools</h2>
        {schools.length === 0 ? <p>No schools yet.</p> : (
          <ul>
            {schools.map((s) => <li key={s.id}>{s.name} ({s.organization})</li>)}
          </ul>
        )}
      </div>
    </main>
  )
}
