import React from 'react'
import UrlShortener from './components/UrlShortener'
import RecentUrls from './components/RecentUrls'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="container py-5">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold text-primary">Q Short</h1>
          <p className="lead text-muted">Shorten your URLs instantly</p>
        </div>

        {/* URL Shortener Component */}
        <UrlShortener />

        {/* Recent URLs Component */}
        <RecentUrls />
      </div>
    </div>
  )
}

export default App