const express = require('express')
const router = express.Router()
const Asset = require('../models/Asset')

router.get('/stats', async (req, res) => {
  try {
    // run all counts in parallel so it's faster
    const [total, allocated, available, damaged, electronics, furniture] = await Promise.all([
      Asset.countDocuments(),
      Asset.countDocuments({ status: 'Allocated' }),
      Asset.countDocuments({ status: 'Available' }),
      Asset.countDocuments({ status: 'Damaged' }),
      Asset.countDocuments({ category: 'Electronics' }),
      Asset.countDocuments({ category: 'Furniture' })
    ])

    res.json({
      success: true,
      data: {
        total,
        allocated,
        available,
        damaged,
        by_category: {
          Electronics: electronics,
          Furniture: furniture
        }
      }
    })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

module.exports = router
