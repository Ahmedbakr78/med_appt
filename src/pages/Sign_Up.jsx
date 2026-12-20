import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'

// Sign-Up form: Role, Name, Email, Phone, Password and confirmation.
export default function Sign_Up({ setNotice }) {
  const [form, setForm] = useState({ role: 'Patient', name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!/^\+?[0-9 ()-]{7,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number.'
    if (form.password.length < 8) next.password = 'The password must be at least 8 characters.'
    if (form.password !== form.confirm) next.confirm = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setBusy(true)
    try {
      // Registration API call
      const data = await api.register({ role: form.role, name: form.name, email: form.email, phone: form.phone, password: form.password })
      login(data.user, data.token)
      setNotice?.({ message: 'Account created - welcome!', type: 'success' })
      navigate('/appointments')
    } catch (err) {
      setErrors({ server: err.message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card form-card">
      <h1>Sign Up</h1>
      <form onSubmit={submit} noValidate>
        <label>Role
          <select name="role" value={form.role} onChange={change}>
            <option>Patient</option>
            <option>Doctor</option>
            <option>Admin</option>
          </select>
        </label>
        <label>Name
          <input name="name" value={form.name} onChange={change} placeholder="Full name" />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>
        <label>Phone
          <input name="phone" value={form.phone} onChange={change} placeholder="+1 555 010 2030" />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </label>
        <label>Password
          <input name="password" type="password" value={form.password} onChange={change} />
          {errors.password && <span className="error">{errors.password}</span>}
        </label>
        <label>Confirm password
          <input name="confirm" type="password" value={form.confirm} onChange={change} />
          {errors.confirm && <span className="error">{errors.confirm}</span>}
        </label>
        {errors.server && <p className="error">{errors.server}</p>}
        <button disabled={busy} type="submit">{busy ? 'Creating…' : 'Create account'}</button>
      </form>
    </section>
  )
}
