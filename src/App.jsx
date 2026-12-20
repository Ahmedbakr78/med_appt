import { useState } from 'react'
import Navbar from './components/Navbar'
import Notification from './components/Notification'
import AppRoutes from './AppRoutes'

// App shell: Navbar + application-wide Notification + routed pages.
export default function App() {
  const [notice, setNotice] = useState(null)

  return (
    <div className="app">
      <Navbar />
      {/* Notification is integrated here for application-wide visibility. */}
      <Notification message={notice?.message} type={notice?.type} onClose={() => setNotice(null)} />
      <main className="container">
        <AppRoutes setNotice={setNotice} />
      </main>
      <footer className="footer">StayHealthy · Connecting patients and doctors everywhere</footer>
    </div>
  )
}
