import { useState } from 'react'

// Short appointment form: only the Name and Phone Number fields.
export default function AppointmentFormIC({ onSubmit, doctor }) {
  const [form, setForm] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!/^\+?[0-9 ()-]{7,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      onSubmit({ ...form, doctor: doctor?.name || '' })
      setForm({ name: '', phone: '' })
    }
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>Book an appointment{doctor ? ` with ${doctor.name}` : ''}</h2>
      <label>Name
        <input name="name" value={form.name} onChange={change} placeholder="Patient name" />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>
      <label>Phone Number
        <input name="phone" value={form.phone} onChange={change} placeholder="+1 555 010 2030" />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </label>
      <button type="submit">Book appointment</button>
    </form>
  )
}
