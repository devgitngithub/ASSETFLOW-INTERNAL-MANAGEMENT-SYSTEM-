import React, { useState, useEffect } from 'react'
import { getDashboardStats } from '../api'

function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  async function loadStats() {
    try {
      const res = await getDashboardStats()
      setStats(res.data.data)
    } catch (err) {
      console.error('stats fetch failed', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="spinner" />

  const total = stats?.total || 0
  const available = stats?.available || 0
  const allocated = stats?.allocated || 0
  const damaged = stats?.damaged || 0

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Asset Management Overview</p>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate('assets')}>
          + Manage Assets
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-total">
          <div className="stat-label">Total Assets</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card stat-available">
          <div className="stat-label">Available</div>
          <div className="stat-value">{available}</div>
        </div>
        <div className="stat-card stat-allocated">
          <div className="stat-label">Allocated</div>
          <div className="stat-value">{allocated}</div>
        </div>
        <div className="stat-card stat-damaged">
          <div className="stat-label">Damaged</div>
          <div className="stat-value">{damaged}</div>
        </div>
      </div>

      {/* category split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700, marginBottom: 10 }}>Electronics</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 700, color: 'var(--accent)' }}>
            {stats?.by_category?.Electronics || 0}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>assets tracked</div>
        </div>
        <div className="card">
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700, marginBottom: 10 }}>Furniture</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 700, color: 'var(--accent)' }}>
            {stats?.by_category?.Furniture || 0}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>assets tracked</div>
        </div>
      </div>

      <div className="card">
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Utilization</div>
        {total > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <ProgressBar label={`${Math.round((allocated / total) * 100)}% Allocated`} pct={(allocated / total) * 100} color="var(--warning)" />
            <ProgressBar label={`${Math.round((available / total) * 100)}% Available`} pct={(available / total) * 100} color="var(--success)" />
            <ProgressBar label={`${Math.round((damaged / total) * 100)}% Damaged`} pct={(damaged / total) * 100} color="var(--danger)" />
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>no assets yet</p>
        )}
      </div>
    </div>
  )
}

function ProgressBar({ label, pct, color }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <div style={{ flex: 1, height: 8, background: 'var(--border)', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ height: '100%', background: color, width: `${pct}%`, borderRadius: 4 }} />
      </div>
      <span style={{ fontSize: 13, color: 'var(--text-secondary)', minWidth: 100 }}>{label}</span>
    </div>
  )
}

export default Dashboard
