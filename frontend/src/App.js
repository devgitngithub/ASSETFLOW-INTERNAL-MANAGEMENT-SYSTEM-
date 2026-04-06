import React, { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/Dashboard'
import Assets from './pages/Assets'
import History from './pages/History'
import './styles/app.css'

function App() {
  const [page, setPage] = useState('dashboard')

  function renderPage() {
    if (page === 'dashboard') return <Dashboard onNavigate={setPage} />
    if (page === 'assets') return <Assets />
    if (page === 'history') return <History />
    return <Dashboard onNavigate={setPage} />
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">AF</span>
          <div>
            <div className="logo-name">AssetFlow</div>
            <div className="logo-sub">SGCA Technologies</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button className={`nav-item ${page === 'dashboard' ? 'nav-item-active' : ''}`} onClick={() => setPage('dashboard')}>
            <span className="nav-icon">⬡</span>
            <span>Dashboard</span>
          </button>
          <button className={`nav-item ${page === 'assets' ? 'nav-item-active' : ''}`} onClick={() => setPage('assets')}>
            <span className="nav-icon">⊞</span>
            <span>Assets</span>
          </button>
          <button className={`nav-item ${page === 'history' ? 'nav-item-active' : ''}`} onClick={() => setPage('history')}>
            <span className="nav-icon">◷</span>
            <span>History</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-text">Admin Panel</div>
        </div>
      </aside>

      <main className="main-content">
        <div className="page-wrapper">
          {renderPage()}
        </div>
      </main>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a2236',
            color: '#f1f5f9',
            border: '1px solid #2d3748',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '14px'
          }
        }}
      />
    </div>
  )
}

export default App
