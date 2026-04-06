import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { getAssets, createAsset, updateAsset, deleteAsset, markDamaged, allocateAsset, returnAsset } from '../api'
import AssetFormModal from '../components/AssetFormModal'
import AllocationModal from '../components/AllocationModal'
import ConfirmModal from '../components/ConfirmModal'

function StatusBadge({ status }) {
  const cls = `badge badge-${status.toLowerCase()}`
  return <span className={cls}>{status}</span>
}

function Assets() {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const [showForm, setShowForm] = useState(false)
  const [editAsset, setEditAsset] = useState(null)
  const [allocateTarget, setAllocateTarget] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [damageTarget, setDamageTarget] = useState(null)

  useEffect(() => {
    loadAssets()
  }, [categoryFilter, statusFilter])

  async function loadAssets() {
    setLoading(true)
    try {
      const params = {}
      if (categoryFilter !== 'All') params.category = categoryFilter
      if (statusFilter !== 'All') params.status = statusFilter
      const res = await getAssets(params)
      setAssets(res.data.data)
    } catch (err) {
      toast.error('could not load assets')
    } finally {
      setLoading(false)
    }
  }

  async function handleFormSubmit(formData) {
    try {
      if (editAsset) {
        await updateAsset(editAsset._id, formData)
        toast.success('asset updated')
      } else {
        await createAsset(formData)
        toast.success('asset added')
      }
      setShowForm(false)
      setEditAsset(null)
      loadAssets()
    } catch (err) {
      toast.error(err.response?.data?.message || 'something went wrong')
    }
  }

  async function handleDelete() {
    try {
      await deleteAsset(deleteTarget._id)
      toast.success('asset deleted')
      setDeleteTarget(null)
      loadAssets()
    } catch (err) {
      toast.error('delete failed')
    }
  }

  async function handleDamage() {
    try {
      await markDamaged(damageTarget._id)
      toast.success('marked as damaged')
      setDamageTarget(null)
      loadAssets()
    } catch (err) {
      toast.error(err.response?.data?.message || 'failed')
    }
  }

  async function handleAllocate(data) {
    try {
      await allocateAsset(data)
      toast.success('asset allocated')
      setAllocateTarget(null)
      loadAssets()
    } catch (err) {
      // show the exact error from backend (e.g. "Asset not available")
      toast.error(err.response?.data?.message || 'allocation failed')
    }
  }

  async function handleReturn(asset) {
    try {
      await returnAsset(asset._id)
      toast.success('asset returned')
      loadAssets()
    } catch (err) {
      toast.error('return failed')
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Assets</h1>
          <p className="page-subtitle">{assets.length} asset{assets.length !== 1 ? 's' : ''} found</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditAsset(null); setShowForm(true) }}>
          + Add Asset
        </button>
      </div>

      {/* filters */}
      <div style={{ display: 'flex', gap: 20, marginBottom: 18, flexWrap: 'wrap' }}>
        <div className="filters-bar" style={{ marginBottom: 0 }}>
          <span className="filter-label">Category:</span>
          {['All', 'Electronics', 'Furniture'].map(f => (
            <button key={f} className={`filter-btn ${categoryFilter === f ? 'filter-btn-active' : ''}`} onClick={() => setCategoryFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="filters-bar" style={{ marginBottom: 0 }}>
          <span className="filter-label">Status:</span>
          {['All', 'Available', 'Allocated', 'Damaged'].map(f => (
            <button key={f} className={`filter-btn ${statusFilter === f ? 'filter-btn-active' : ''}`} onClick={() => setStatusFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* table */}
      {loading ? (
        <div className="spinner" />
      ) : assets.length === 0 ? (
        <div className="empty-state">
          <p>No assets found.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Asset Name</th>
                <th>Category</th>
                <th>Serial Number</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset, i) => (
                <tr key={asset._id} className={asset.status === 'Damaged' ? 'row-damaged' : ''}>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{asset.asset_name}</td>
                  <td>
                    <span style={{ fontSize: 12, padding: '2px 8px', borderRadius: 4, background: 'var(--accent-dim)', color: 'var(--accent)', fontWeight: 600 }}>
                      {asset.category}
                    </span>
                  </td>
                  <td className="td-mono">{asset.serial_number}</td>
                  <td><StatusBadge status={asset.status} /></td>
                  <td style={{ color: asset.assigned_to ? 'var(--text-primary)' : 'var(--text-muted)', fontSize: 13 }}>
                    {asset.assigned_to || '—'}
                  </td>
                  <td>
                    <div className="actions-bar">
                      {asset.status === 'Available' && (
                        <button className="btn btn-warning btn-sm" onClick={() => setAllocateTarget(asset)}>Allocate</button>
                      )}
                      {asset.status === 'Allocated' && (
                        <button className="btn btn-success btn-sm" onClick={() => handleReturn(asset)}>Return</button>
                      )}
                      <button className="btn btn-ghost btn-sm" onClick={() => { setEditAsset(asset); setShowForm(true) }}>Edit</button>
                      {asset.status !== 'Damaged' && (
                        <button
                          className="btn btn-sm"
                          style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}
                          onClick={() => setDamageTarget(asset)}
                        >
                          Damage
                        </button>
                      )}
                      <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(asset)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <AssetFormModal
          asset={editAsset}
          onClose={() => { setShowForm(false); setEditAsset(null) }}
          onSubmit={handleFormSubmit}
        />
      )}

      {allocateTarget && (
        <AllocationModal
          asset={allocateTarget}
          onClose={() => setAllocateTarget(null)}
          onSubmit={handleAllocate}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Asset"
          message={`Delete "${deleteTarget.asset_name}"? This can't be undone.`}
          confirmLabel="Delete"
          confirmClass="btn-danger"
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}

      {damageTarget && (
        <ConfirmModal
          title="Mark as Damaged"
          message={`Mark "${damageTarget.asset_name}" as damaged? It'll be removed from the available pool.`}
          confirmLabel="Yes, Mark Damaged"
          confirmClass="btn-warning"
          onConfirm={handleDamage}
          onClose={() => setDamageTarget(null)}
        />
      )}
    </div>
  )
}

export default Assets
