import { useState } from 'react'

// Doctor card with the cancel-appointment logic:
// cancelling removes the appointment from React state AND from localStorage.
export default function DoctorCard({ appointment, onCancel }) {
  const [cancelled, setCancelled] = useState(false)

  const cancel = () => {
    if (!window.confirm(`Cancel the appointment with ${appointment.doctor} on ${appointment.date} ${appointment.time}?`)) {
      return
    }

    // 1) Remove this appointment from the list stored in localStorage.
    try {
      const stored = JSON.parse(localStorage.getItem('stayhealthy_appointments')) || []
      const next = stored.filter((a) => a.id !== appointment.id)
      localStorage.setItem('stayhealthy_appointments', JSON.stringify(next))
    } catch {
      localStorage.removeItem('stayhealthy_appointments')
    }

    // 2) Update the component state and the parent state that renders the list.
    setCancelled(true)
    onCancel(appointment.id)
  }

  if (cancelled) {
    return (
      <article className="card doctor-card">
        <h3>{appointment.doctor || 'Doctor'}</h3>
        <p className="muted">Appointment cancelled and removed from your list.</p>
      </article>
    )
  }

  return (
    <article className="card doctor-card">
      <h3>{appointment.doctor || 'Doctor'}</h3>
      <p className="muted">{appointment.specialty || 'General medicine'}</p>
      <p><strong>{appointment.name}</strong> · {appointment.phone}</p>
      <p>{appointment.date} at {appointment.time}</p>
      <button type="button" className="danger" onClick={cancel}>Cancel appointment</button>
    </article>
  )
}
