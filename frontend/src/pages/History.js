import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { getAllocationHistory } from '../api'

function History() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  async function fetchHistory() {
    setLoading(true)
    try {
      const res = await getAllocationHistory()
      setHistory(res.data.data)
    } catch {
      toast.error('failed to load history')
    } finally {
      setLoading(false)
    }
  }

  function formatDate(d) {
    return new Date(d).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">History</h1>
          <p className="page-subtitle">last 50 allocation/return events</p>
        </div>
        <button className="btn btn-ghost" onClick={fetchHistory}>↺ Refresh</button>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : history.length === 0 ? (
        <div className="empty-state"><p>no history yet</p></div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Asset</th>
                <th>Serial No.</th>
                <th>Employee</th>
                <th>Action</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, i) => (
                <tr key={item._id}>
                  <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{item.asset_name}</td>
                  <td className="td-mono">{item.serial_number}</td>
                  <td>{item.employee_name}</td>
                  <td>
                    {item.action === 'Allocated' ? (
                      <span className="badge badge-allocated">{item.action}</span>
                    ) : (
                      <span className="badge badge-available">{item.action}</span>
                    )}
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{formatDate(item.action_date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default History
