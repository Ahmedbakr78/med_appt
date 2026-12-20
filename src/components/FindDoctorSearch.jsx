import { useEffect, useState } from 'react'
import { api } from '../api'

// Doctor search used in the Appointment Booking flow.
export default function FindDoctorSearch({ onSelect }) {
  const [query, setQuery] = useState('')
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    api.doctors(query)
      .then((data) => { if (active) { setDoctors(data); setError('') } })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [query])

  return (
    <section className="card">
      <h2>Find a doctor</h2>
      <label htmlFor="doctor-search">Search by name or specialty</label>
      <input
        id="doctor-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. cardiologist"
      />
      {loading && <p className="muted">Searching…</p>}
      {error && <p className="error">{error}</p>}
      <ul className="doctor-list">
        {doctors.map((doc) => (
          <li key={doc.id}>
            <div>
              <strong>{doc.name}</strong> - {doc.specialty} · ⭐ {doc.rating}
            </div>
            <button type="button" onClick={() => onSelect(doc)}>Select</button>
          </li>
        ))}
        {!loading && doctors.length === 0 && <li className="muted">No doctors match your search.</li>}
      </ul>
    </section>
  )
}
