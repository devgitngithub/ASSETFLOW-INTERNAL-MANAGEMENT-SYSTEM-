const express = require('express')
const router = express.Router()
const Asset = require('../models/Asset')

// get all assets, can filter by category or status via query params
router.get('/', async (req, res) => {
  try {
    const filter = {}
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category
    }
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status
    }

    const assets = await Asset.find(filter).sort({ createdAt: -1 })
    res.json({ success: true, data: assets })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// get one asset by id
router.get('/:id', async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id)
    if (!asset) return res.status(404).json({ success: false, message: 'asset not found' })
    res.json({ success: true, data: asset })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// create new asset
router.post('/', async (req, res) => {
  try {
    const { asset_name, category, serial_number, status } = req.body

    // check for duplicate serial number before saving
    const exists = await Asset.findOne({ serial_number })
    if (exists) {
      return res.status(400).json({ success: false, message: 'serial number already exists' })
    }

    const asset = await Asset.create({ asset_name, category, serial_number, status })
    res.status(201).json({ success: true, data: asset, message: 'asset created' })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msgs = Object.values(err.errors).map(e => e.message)
      return res.status(400).json({ success: false, message: msgs.join(', ') })
    }
    res.status(500).json({ success: false, message: err.message })
  }
})

// update asset
router.put('/:id', async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id)
    if (!asset) return res.status(404).json({ success: false, message: 'asset not found' })

    const { asset_name, category, serial_number, status } = req.body

    // if serial changed make sure it's not taken by someone else
    if (serial_number && serial_number !== asset.serial_number) {
      const taken = await Asset.findOne({ serial_number })
      if (taken) return res.status(400).json({ success: false, message: 'serial number already in use' })
    }

    // clear assigned_to if status is no longer Allocated
    let assigned_to = asset.assigned_to
    if (status && status !== 'Allocated') assigned_to = null

    const updated = await Asset.findByIdAndUpdate(
      req.params.id,
      { asset_name, category, serial_number, status, assigned_to },
      { new: true, runValidators: true }
    )

    res.json({ success: true, data: updated, message: 'asset updated' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// mark asset as damaged
// TODO: maybe add a damage reason field later
router.patch('/:id/damage', async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id)
    if (!asset) return res.status(404).json({ success: false, message: 'asset not found' })

    asset.status = 'Damaged'
    asset.assigned_to = null
    await asset.save()

    res.json({ success: true, data: asset, message: 'marked as damaged' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// delete asset
router.delete('/:id', async (req, res) => {
  try {
    const asset = await Asset.findByIdAndDelete(req.params.id)
    if (!asset) return res.status(404).json({ success: false, message: 'asset not found' })
    res.json({ success: true, message: 'deleted successfully' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
