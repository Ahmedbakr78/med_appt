import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../api'

// Search-results page: lists doctors matching the speciality from the URL.
export default function SearchResults() {
  const [params] = useSearchParams()
  const speciality = params.get('speciality') || ''
  const [doctors, setDoctors] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    api.doctors(speciality)
      .then((data) => { if (active) setDoctors(data) })
      .catch((err) => { if (active) setError(err.message) })
    return () => { active = false }
  }, [speciality])

  return (
    <section className="page">
      <h1>Search results</h1>
      <p className="muted">
        Speciality: <strong>{speciality}</strong> · {doctors.length} doctor(s) found
      </p>
      {error && <p className="error">{error}</p>}
      <div className="card-grid">
        {doctors.map((doc) => (
          <article key={doc.id} className="card doctor-card">
            <h3>{doc.name}</h3>
            <p className="muted">{doc.specialty} · ⭐ {doc.rating}</p>
            <Link to="/appointments" className="button-link">Book an appointment</Link>
          </article>
        ))}
      </div>
      {doctors.length === 0 && !error && <p className="muted">No doctors match this speciality.</p>}
    </section>
  )
}
