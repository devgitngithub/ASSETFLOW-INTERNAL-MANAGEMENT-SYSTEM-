const express = require('express')
const router = express.Router()
const Asset = require('../models/Asset')
const AllocationHistory = require('../models/AllocationHistory')

// allocate an asset to an employee
router.post('/allocate', async (req, res) => {
  try {
    const { asset_id, employee_name } = req.body

    if (!asset_id || !employee_name) {
      return res.status(400).json({ success: false, message: 'asset and employee name are required' })
    }

    const asset = await Asset.findById(asset_id)
    if (!asset) return res.status(404).json({ success: false, message: 'asset not found' })

    // core business rule - only available assets can be assigned
    if (asset.status !== 'Available') {
      return res.status(400).json({ success: false, message: 'Asset not available' })
    }

    asset.status = 'Allocated'
    asset.assigned_to = employee_name.trim()
    await asset.save()

    // log it
    await AllocationHistory.create({
      asset_id: asset._id,
      asset_name: asset.asset_name,
      serial_number: asset.serial_number,
      employee_name: employee_name.trim(),
      action: 'Allocated'
    })

    console.log(`asset ${asset.serial_number} allocated to ${employee_name}`)

    res.json({ success: true, data: asset, message: `allocated to ${employee_name}` })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: err.message })
  }
})

// return asset back to available pool
router.post('/return/:asset_id', async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.asset_id)
    if (!asset) return res.status(404).json({ success: false, message: 'asset not found' })

    if (asset.status !== 'Allocated') {
      return res.status(400).json({ success: false, message: 'asset is not currently allocated' })
    }

    const prevEmployee = asset.assigned_to

    // save history first before clearing the name
    await AllocationHistory.create({
      asset_id: asset._id,
      asset_name: asset.asset_name,
      serial_number: asset.serial_number,
      employee_name: prevEmployee,
      action: 'Returned'
    })

    asset.status = 'Available'
    asset.assigned_to = null
    await asset.save()

    res.json({ success: true, data: asset, message: `returned by ${prevEmployee}` })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// get history log
router.get('/history', async (req, res) => {
  try {
    const history = await AllocationHistory.find().sort({ action_date: -1 }).limit(50)
    res.json({ success: true, data: history })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
