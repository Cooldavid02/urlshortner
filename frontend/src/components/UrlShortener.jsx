import React, { useState } from 'react'
import axios from 'axios'

const UrlShortener = ({ onUrlCreated }) => {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await axios.post('/api/shorten', { originalUrl: url })
      setResult(response.data)
      setUrl('')
      // Refresh recent URLs
      if (onUrlCreated) {
        onUrlCreated()
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to shorten URL')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(`http://localhost:5000/api/${result.shortCode}`)
      alert('URL copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const resetForm = () => {
    setResult(null)
    setError('')
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <div className="card">
          <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="urlInput" className="form-label fw-semibold">
                  Enter URL to shorten
                </label>
                <div className="input-group">
                  <input
                    type="url"
                    className="form-control form-control-lg"
                    id="urlInput"
                    placeholder="https://example.com/very-long-url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                    disabled={loading}
                  />
                  <button 
                    className="btn btn-primary btn-lg" 
                    type="submit" 
                    disabled={loading || !url}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Shortening...
                      </>
                    ) : (
                      'Shorten'
                    )}
                  </button>
                </div>
              </div>
            </form>

            {error && (
              <div className="alert alert-danger d-flex align-items-center" role="alert">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            )}

            {result && (
              <div className="alert alert-success">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>Short URL:</strong>
                    <br />
                    <a 
                      href={`http://localhost:5000/api/${result.shortCode}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-decoration-none"
                    >
                      http://localhost:5000/api/{result.shortCode}
                    </a>
                    <br />
                    <small className="text-muted">
                      Clicks: {result.clicks} | 
                      Original: <span className="text-truncate">{result.originalUrl}</span>
                    </small>
                  </div>
                  <div className="d-flex gap-2">
                    <button 
                      className="btn btn-outline-primary btn-sm"
                      onClick={copyToClipboard}
                    >
                      <i className="bi bi-clipboard me-1"></i>
                      Copy
                    </button>
                    <button 
                      className="btn btn-outline-secondary btn-sm"
                      onClick={resetForm}
                    >
                      <i className="bi bi-plus-circle me-1"></i>
                      New
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UrlShortener