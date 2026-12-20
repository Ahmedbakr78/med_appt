import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

// Doctor search used in the Appointment Booking flow.
// Selecting a speciality navigates to the search-results route for it.
export default function FindDoctorSearch({ onSelect }) {
  const [query, setQuery] = useState('')
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [speciality, setSpeciality] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let active = true
    setLoading(true)
    api.doctors(query)
      .then((data) => { if (active) { setDoctors(data); setError('') } })
      .catch((err) => { if (active) setError(err.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [query])

  const specialities = [...new Set(doctors.map((d) => d.specialty))].sort()

  const onSpecialityChange = (e) => {
    const value = e.target.value
    setSpeciality(value)
    if (value) {
      // Navigate to the search-results route based on the selected speciality.
      navigate(`/search-results?speciality=${encodeURIComponent(value)}`)
    }
  }

  return (
    <section className="card">
      <h2>Find a doctor</h2>
      <label htmlFor="speciality-select">Speciality</label>
      <select id="speciality-select" value={speciality} onChange={onSpecialityChange}>
        <option value="">All specialities</option>
        {specialities.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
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
