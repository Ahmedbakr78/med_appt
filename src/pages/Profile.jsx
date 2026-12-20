import ProfileCard from '../components/ProfileCard'
import GiveReviews from '../components/GiveReviews'

export default function Profile({ setNotice }) {
  return (
    <section className="page">
      <h1>Profile & reviews</h1>
      <ProfileCard onSaved={() => setNotice?.({ message: 'Profile updated.', type: 'success' })} />
      <GiveReviews />
    </section>
  )
}
