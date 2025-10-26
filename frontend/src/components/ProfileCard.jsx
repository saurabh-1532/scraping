import '../styles/ProfileCard.css'

export default function ProfileCard({ profile }) {
  return (
    <div className="profile-card">
      <div className="card-header">
        <div className="username-section">
          <h2>{profile.username}</h2>
          <div className="rating-container">
            <span className="star-level">{profile.starLevel}</span>
            <span className="rating-points">{profile.ratingPoints}</span>
          </div>
        </div>
        <div className="country-badge">{profile.country}</div>
      </div>

      <div className="card-content">
        <div className="info-grid">
          <div className="info-item">
            <span className="label">Global Rank</span>
            <span className="value">{profile.globalRank}</span>
          </div>
          <div className="info-item">
            <span className="label">Contests Participated</span>
            <span className="value">{profile.contestsParticipated}</span>
          </div>
          <div className="info-item">
            <span className="label">Type</span>
            <span className="value">{profile.studentOrPro || 'N/A'}</span>
          </div>
          <div className="info-item">
            <span className="label">Pro Plan</span>
            <span className="value">{profile.proPlan || 'No'}</span>
          </div>
        </div>

        {profile.institution && (
          <div className="institution-section">
            <span className="label">Institution</span>
            <span className="value">{profile.institution}</span>
          </div>
        )}

        {profile.badges && profile.badges.length > 0 && (
          <div className="badges-section">
            <h3>Badges ({profile.numberOfBadges})</h3>
            <div className="badges-container">
              {profile.badges.map((badge, index) => (
                <span key={index} className="badge">
                  🏆 {badge}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

