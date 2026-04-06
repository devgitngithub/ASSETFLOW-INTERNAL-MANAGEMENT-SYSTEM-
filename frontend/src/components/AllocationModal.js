import React, { useState } from 'react'

function AllocationModal({ asset, onClose, onSubmit }) {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    await onSubmit({ asset_id: asset._id, employee_name: name })
    setLoading(false)
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Allocate Asset</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        {/* show which asset we're allocating */}
        <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: 6, padding: '10px 14px', marginBottom: 18 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 3 }}>{asset.asset_name}</div>
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{asset.category}</span>
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{asset.serial_number}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Employee Name</label>
              <input
                className="form-control"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Full name"
                required
                autoFocus
              />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="btn btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading || !name.trim()} style={{ flex: 1 }}>
                {loading ? 'Allocating...' : 'Allocate'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AllocationModal
