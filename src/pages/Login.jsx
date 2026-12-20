import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'

// Login form: Email and Password.
export default function Login({ setNotice }) {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      // Login authentication API call
      const data = await api.login({ email: form.email, password: form.password })
      login(data.user, data.token)
      setNotice?.({ message: `Welcome back, ${data.user.name}!`, type: 'success' })
      navigate('/appointments')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card form-card">
      <h1>Login</h1>
      <form onSubmit={submit}>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required />
        </label>
        <label>Password
          <input name="password" type="password" value={form.password} onChange={change} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button disabled={busy} type="submit">{busy ? 'Signing in…' : 'Login'}</button>
      </form>
      <p className="muted">No account yet? <a href="/signup">Sign up</a></p>
    </section>
  )
}
