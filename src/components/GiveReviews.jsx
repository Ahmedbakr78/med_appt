import { useState } from 'react'

// Review form - disabled after the review is posted.
export default function GiveReviews() {
  const [review, setReview] = useState({ doctor: '', rating: '5', comment: '' })
  const [submitted, setSubmitted] = useState(false)

  const change = (e) => setReview({ ...review, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="card">
      <h2>Give a review</h2>
      <form onSubmit={submit}>
        <label>Doctor
          <input name="doctor" value={review.doctor} onChange={change} disabled={submitted} required />
        </label>
        <label>Rating
          <select name="rating" value={review.rating} onChange={change} disabled={submitted}>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{'⭐'.repeat(n)} ({n})</option>)}
          </select>
        </label>
        <label>Comment
          <textarea name="comment" rows="3" value={review.comment} onChange={change} disabled={submitted} />
        </label>
        <button type="submit" disabled={submitted}>
          {submitted ? 'Review submitted ✓' : 'Submit review'}
        </button>
      </form>
      {submitted && (
        <p className="muted">
          Thanks! Your {review.rating}-star review for {review.doctor} was recorded. The form is disabled to prevent duplicates.
        </p>
      )}
    </section>
  )
}
