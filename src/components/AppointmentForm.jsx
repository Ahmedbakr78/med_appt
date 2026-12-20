import { useState } from 'react'

// Full appointment form: Name, Phone Number, Date and Time.
export default function AppointmentForm({ onSubmit, doctor }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '' })
  const [errors, setErrors] = useState({})

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!/^\+?[0-9 ()-]{7,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number.'
    if (!form.date) next.date = 'Pick a date.'
    if (!form.time) next.time = 'Pick a time.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      onSubmit({ ...form, doctor: doctor?.name || '' })
      setForm({ name: '', phone: '', date: '', time: '' })
    }
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h2>Detailed appointment{doctor ? ` with ${doctor.name}` : ''}</h2>
      <label>Name <input name="name" value={form.name} onChange={change} /></label>
      {errors.name && <span className="error">{errors.name}</span>}
      <label>Phone Number <input name="phone" value={form.phone} onChange={change} /></label>
      {errors.phone && <span className="error">{errors.phone}</span>}
      <label>Date <input name="date" type="date" value={form.date} onChange={change} /></label>
      {errors.date && <span className="error">{errors.date}</span>}
      <label>Time <input name="time" type="time" value={form.time} onChange={change} /></label>
      {errors.time && <span className="error">{errors.time}</span>}
      <button type="submit">Confirm appointment</button>
    </form>
  )
}
