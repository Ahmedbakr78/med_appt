// Doctor card with the cancel-appointment logic.
export default function DoctorCard({ appointment, onCancel }) {
  const cancel = () => {
    if (window.confirm(`Cancel the appointment with ${appointment.doctor} on ${appointment.date} ${appointment.time}?`)) {
      onCancel(appointment.id)
    }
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
