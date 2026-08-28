// ProfileCard.jsx
import './ProfileCard.css'

function ProfileCard() {
  return (
    <div className="bg-gray-100 p-6 rounded-lg max-w-xs">
      <h2 className="profile-name">Alex Johnson</h2>
      <p className="profile-bio">Full-stack developer based in Sydney.</p>
      <button className="profile-button">View Profile</button>
    </div>
  )
}

export default ProfileCard