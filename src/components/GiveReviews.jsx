import { useState } from 'react'

// Per-report review form:
// - one row per appointment "report" (saved in localStorage)
// - the "Give Review" button opens a popup with Name, Rating and Review fields
// - after a report is reviewed, its control is replaced by a disabled
//   "Review submitted" state and the saved review is kept per report id.
const loadJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback
  } catch {
    return fallback
  }
}

export default function GiveReviews() {
  const [reviews, setReviews] = useState(() => loadJson('stayhealthy_reviews', {}))
  const [reports] = useState(() => {
    const appts = loadJson('stayhealthy_appointments', [])
    return appts.length
      ? appts.map((a) => ({ id: a.id, label: `${a.doctor || 'Doctor'} - ${a.date || 'visit'}` }))
      : [{ id: 'general', label: 'General consultation' }]
  })
  const [openId, setOpenId] = useState(null)
  const [form, setForm] = useState({ name: '', rating: '5', review: '' })
  const [error, setError] = useState('')

  const openPopup = (report) => {
    setForm({ name: '', rating: '5', review: '' })
    setError('')
    setOpenId(report.id)
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.review.trim()) {
      setError('Name and Review are required.')
      return
    }
    const next = { ...reviews, [openId]: { ...form, savedAt: new Date().toISOString() } }
    localStorage.setItem('stayhealthy_reviews', JSON.stringify(next))
    setReviews(next)
    setOpenId(null)
  }

  return (
    <section className="card">
      <h2>Give a review</h2>
      <ul className="report-list">
        {reports.map((report) => (
          <li key={report.id}>
            <span>{report.label}</span>
            {reviews[report.id] ? (
              <button type="button" disabled>Review submitted ✓</button>
            ) : (
              <button type="button" onClick={() => openPopup(report)}>Give Review</button>
            )}
          </li>
        ))}
      </ul>

      {openId && (
        <div className="modal-backdrop" onClick={() => setOpenId(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="Give a review" onClick={(e) => e.stopPropagation()}>
            <h3>Review your visit</h3>
            <form onSubmit={submit}>
              <label>Name
                <input name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </label>
              <label>Rating
                <select name="rating" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'⭐'.repeat(n)} ({n})</option>)}
                </select>
              </label>
              <label>Review
                <textarea name="review" rows="3" value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} required />
              </label>
              {error && <p className="error">{error}</p>}
              <div className="modal-actions">
                <button type="submit">Submit review</button>
                <button type="button" className="link-button" onClick={() => setOpenId(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
