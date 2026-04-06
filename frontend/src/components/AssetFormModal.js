import React, { useState, useEffect } from 'react'

function AssetFormModal({ asset, onClose, onSubmit }) {
  const [form, setForm] = useState({
    asset_name: '',
    category: 'Electronics',
    serial_number: '',
    status: 'Available'
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (asset) {
      setForm({
        asset_name: asset.asset_name || '',
        category: asset.category || 'Electronics',
        serial_number: asset.serial_number || '',
        status: asset.status || 'Available'
      })
    }
  }, [asset])

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
  }

  const isEdit = Boolean(asset)

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Asset' : 'Add Asset'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            <div className="form-group">
              <label className="form-label">Asset Name</label>
              <input className="form-control" name="asset_name" value={form.asset_name} onChange={handleChange} placeholder="e.g. Dell Latitude 5520" required />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" name="category" value={form.category} onChange={handleChange}>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Serial Number</label>
              <input className="form-control text-mono" name="serial_number" value={form.serial_number} onChange={handleChange} placeholder="e.g. SN-2024-001" required />
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-control" name="status" value={form.status} onChange={handleChange}>
                <option value="Available">Available</option>
                <option value="Damaged">Damaged</option>
                {isEdit && <option value="Allocated">Allocated</option>}
              </select>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              <button type="button" className="btn btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving} style={{ flex: 1 }}>
                {saving ? 'Saving...' : isEdit ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AssetFormModal
