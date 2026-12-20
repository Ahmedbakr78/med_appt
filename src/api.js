// Thin API client for the StayHealthy back-end.
const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:4000'

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const text = await res.text()
  const body = text ? JSON.parse(text) : null
  if (!res.ok) {
    throw new Error(body?.error || `Request failed (${res.status})`)
  }
  return body
}

export const api = {
  register: (payload) => request('/api/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/api/login', { method: 'POST', body: JSON.stringify(payload) }),
  doctors: (search = '') => request('/api/doctors?search=' + encodeURIComponent(search)),
  createAppointment: (payload) => request('/api/appointments', { method: 'POST', body: JSON.stringify(payload) }),
}
