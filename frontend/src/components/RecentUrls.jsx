import React, { useState, useEffect } from 'react'
import axios from 'axios'

const RecentUrls = () => {
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchRecentUrls = async () => {
    try {
      const response = await axios.get('/api/urls/recent')
      setUrls(response.data)
    } catch (error) {
      console.error('Error fetching recent URLs:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecentUrls()
  }, [])

  const copyToClipboard = async (shortCode) => {
    try {
      await navigator.clipboard.writeText(`http://localhost:5000/api/${shortCode}`)
      alert('URL copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  if (loading) {
    return (
      <div className="row justify-content-center mt-4">
        <div className="col-md-10">
          <div className="card">
            <div className="card-body text-center py-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2 mb-0">Loading recent URLs...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-10">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title d-flex align-items-center">
              <i className="bi bi-clock-history text-primary me-2"></i>
              Recently Shortened URLs
            </h5>
            
            {urls.length === 0 ? (
              <div className="text-center py-4 text-muted">
                <i className="bi bi-link-45deg display-4 d-block mb-2"></i>
                <p>No URLs shortened yet. Create your first short URL above!</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Short URL</th>
                      <th>Original URL</th>
                      <th>Clicks</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {urls.map((url) => (
                      <tr key={url.id}>
                        <td>
                          <a 
                            href={`http://localhost:5000/api/${url.shortCode}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                          >
                            http://localhost:5000/api/{url.shortCode}
                          </a>
                        </td>
                        <td>
                          <span 
                            className="text-truncate d-inline-block" 
                            style={{maxWidth: '200px'}}
                            title={url.originalUrl}
                          >
                            {url.originalUrl}
                          </span>
                        </td>
                        <td>
                          <span className="badge bg-primary rounded-pill">
                            {url.clicks}
                          </span>
                        </td>
                        <td>
                          {new Date(url.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => copyToClipboard(url.shortCode)}
                            title="Copy URL"
                          >
                            <i className="bi bi-clipboard"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecentUrls