// Minimal StayHealthy API: registration, login, doctors and appointments.
// No external dependencies - run with: node server/api.js
const http = require('node:http')
const crypto = require('node:crypto')

const PORT = process.env.PORT || 4000
const users = []
const appointments = []
const tokens = new Map()

const doctors = [
  { id: 1, name: 'Dr. Aisha Rahman', specialty: 'Cardiologist', rating: 4.9 },
  { id: 2, name: 'Dr. Marco Silva', specialty: 'Dermatologist', rating: 4.6 },
  { id: 3, name: 'Dr. Lena Fischer', specialty: 'General Practitioner', rating: 4.8 },
  { id: 4, name: 'Dr. Omar Haddad', specialty: 'Pediatrician', rating: 4.7 },
  { id: 5, name: 'Dr. Nina Petrova', specialty: 'Neurologist', rating: 4.5 },
]

function json(res, status, body) {
  const data = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Length': Buffer.byteLength(data),
  })
  res.end(data)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1e6) {
        reject(new Error('Body too large'))
        req.destroy()
      }
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(new Error('Invalid JSON body'))
      }
    })
    req.on('error', reject)
  })
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)

  if (req.method === 'OPTIONS') {
    return json(res, 204, {})
  }

  try {
    // Registration: validates required fields and rejects duplicate emails.
    if (req.method === 'POST' && (url.pathname === '/api/register' || url.pathname === '/api/auth/register')) {
      const { role = 'Patient', name, email, phone, password } = await readBody(req)
      if (!name || !email || !phone || !password) {
        return json(res, 400, { error: 'name, email, phone and password are required' })
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        return json(res, 400, { error: 'invalid email address' })
      }
      if (password.length < 8) {
        return json(res, 400, { error: 'the password must be at least 8 characters' })
      }
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return json(res, 409, { error: 'this email is already registered' })
      }
      const user = { id: users.length + 1, role, name, email, phone, passwordHash: crypto.createHash('sha256').update(password).digest('hex') }
      users.push(user)
      const token = crypto.randomUUID()
      tokens.set(token, user.id)
      const { passwordHash, ...publicUser } = user
      return json(res, 201, { user: publicUser, token })
    }

    // Login: checks email + password.
    if (req.method === 'POST' && (url.pathname === '/api/login' || url.pathname === '/api/auth/login')) {
      const { email, password } = await readBody(req)
      const user = users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase())
      const hash = crypto.createHash('sha256').update(password || '').digest('hex')
      if (!user || user.passwordHash !== hash) {
        return json(res, 401, { error: 'invalid email or password' })
      }
      const token = crypto.randomUUID()
      tokens.set(token, user.id)
      const { passwordHash, ...publicUser } = user
      return json(res, 200, { user: publicUser, token })
    }

    // Doctors list with optional search.
    if (req.method === 'GET' && url.pathname === '/api/doctors') {
      const q = (url.searchParams.get('search') || '').toLowerCase()
      const found = doctors.filter((d) => !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q))
      return json(res, 200, found)
    }

    // Appointments: create + list.
    if (req.method === 'POST' && url.pathname === '/api/appointments') {
      const body = await readBody(req)
      if (!body.name || !body.phone) {
        return json(res, 400, { error: 'name and phone are required' })
      }
      const appt = { id: appointments.length + 1, ...body, createdAt: new Date().toISOString() }
      appointments.push(appt)
      return json(res, 201, appt)
    }
    if (req.method === 'GET' && url.pathname === '/api/appointments') {
      return json(res, 200, appointments)
    }

    return json(res, 404, { error: 'not found' })
  } catch (err) {
    return json(res, 400, { error: err.message })
  }
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`StayHealthy API listening on http://127.0.0.1:${PORT}`)
})
