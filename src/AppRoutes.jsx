import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Sign_Up from './pages/Sign_Up'
import Appointments from './pages/Appointments'
import Profile from './pages/Profile'
import SearchResults from './pages/SearchResults'

export default function AppRoutes({ setNotice }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login setNotice={setNotice} />} />
      <Route path="/signup" element={<Sign_Up setNotice={setNotice} />} />
      <Route path="/appointments" element={<Appointments setNotice={setNotice} />} />
      <Route path="/search-results" element={<SearchResults />} />
      <Route path="/profile" element={<Profile setNotice={setNotice} />} />
      <Route path="*" element={<p>Page not found - <a href="/">go home</a>.</p>} />
    </Routes>
  )
}
