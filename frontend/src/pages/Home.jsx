import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import ProfileCard from '../components/ProfileCard'
import EmptyState from '../components/EmptyState'
import '../styles/Home.css'
import axios from 'axios'

export default function Home() {
  const [username, setUsername] = useState('')
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async () => {
    if (!username.trim()) {
      setError('Please enter a username')
      return
    }

    setLoading(true)
    setError('')
    setProfile(null)

    try {
  const response = await axios.post(`${import.meta.env.VITE_API}/api/scrape`, {
    username: username,
  });

  
  console.log(response.data); 
  setProfile(response.data.profile);
  setUsername('');
} catch (err) {
  
  setError(
    err.response?.data?.error || 'Failed to scrape profile. Please check the username.'
  );
} finally {
  setLoading(false);
}

  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>🍳 CodeChef Profile Scraper</h1>
        <p>Discover amazing CodeChef profiles</p>
      </div>

      <SearchBar
        username={username}
        setUsername={setUsername}
        onSubmit={handleSearch}
        loading={loading}
        error={error}
      />

      {profile && <ProfileCard profile={profile} />}

      {!profile && !loading && !error && <EmptyState />}
    </div>
  )
}

