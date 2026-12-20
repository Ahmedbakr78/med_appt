import { useEffect, useState } from 'react'
import FindDoctorSearch from '../components/FindDoctorSearch'
import AppointmentFormIC from '../components/AppointmentFormIC'
import AppointmentForm from '../components/AppointmentForm'
import DoctorCard from '../components/DoctorCard'

// Appointment booking page: search a doctor, book, manage appointments.
export default function Appointments({ setNotice }) {
  const [doctor, setDoctor] = useState(null)
  const [appointments, setAppointments] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('stayhealthy_appointments')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('stayhealthy_appointments', JSON.stringify(appointments))
  }, [appointments])

  const add = (data) => {
    const appt = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
    setAppointments((prev) => [appt, ...prev])
    setNotice?.({ message: 'Appointment booked!', type: 'success' })
  }

  const cancel = (id) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id))
    setNotice?.({ message: 'Appointment cancelled.', type: 'info' })
  }

  return (
    <section className="page">
      <h1>Appointments</h1>
      <FindDoctorSearch onSelect={setDoctor} />
      <AppointmentFormIC onSubmit={add} doctor={doctor} />
      <AppointmentForm onSubmit={add} doctor={doctor} />
      <h2>My appointments</h2>
      {appointments.length === 0 && <p className="muted">No appointments yet.</p>}
      <div className="card-grid">
        {appointments.map((appt) => (
          <DoctorCard key={appt.id} appointment={appt} onCancel={cancel} />
        ))}
      </div>
    </section>
  )
}
