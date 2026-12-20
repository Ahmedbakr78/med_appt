import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

// Profile card with an inline edit form.
export default function ProfileCard({ onSaved }) {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(() => ({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  }))

  const change = (e) => setDraft({ ...draft, [e.target.name]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    localStorage.setItem('stayhealthy_profile', JSON.stringify(draft))
    setEditing(false)
    onSaved?.()
  }

  return (
    <section className="card profile-card">
      <h2>My profile</h2>
      {!editing ? (
        <>
          <p className="avatar" aria-hidden="true">{(draft.name || '?')[0].toUpperCase()}</p>
          <p><strong>{draft.name}</strong></p>
          <p className="muted">{draft.email} · {draft.phone}</p>
          <button type="button" onClick={() => setEditing(true)}>Edit profile</button>
        </>
      ) : (
        <form onSubmit={save}>
          <label>Name <input name="name" value={draft.name} onChange={change} /></label>
          <label>Email <input name="email" type="email" value={draft.email} onChange={change} /></label>
          <label>Phone <input name="phone" value={draft.phone} onChange={change} /></label>
          <div className="row">
            <button type="submit">Save</button>
            <button type="button" className="secondary" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      )}
    </section>
  )
}
