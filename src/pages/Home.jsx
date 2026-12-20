import { Link } from 'react-router-dom'

// Landing page: project title, tagline and the main navigation links.
export default function Home() {
  return (
    <section className="hero">
      <h1>StayHealthy</h1>
      <p className="tagline">
        A healthcare platform that connects patients with doctors anytime, anywhere -
        built for remote and underserved communities.
      </p>
      <nav className="hero-links" aria-label="Home navigation">
        <Link to="/">Home</Link>
        <Link to="/appointments">Appointments</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/login">Login</Link>
      </nav>
      <div className="cards">
        <article className="card">
          <h2>Book appointments</h2>
          <p>Find a doctor and reserve a date and time that suits you.</p>
        </article>
        <article className="card">
          <h2>Manage your health</h2>
          <p>Keep your profile, appointments and reviews in one place.</p>
        </article>
        <article className="card">
          <h2>Available everywhere</h2>
          <p>Designed for low-bandwidth regions with a clean, accessible UI.</p>
        </article>
      </div>
    </section>
  )
}
