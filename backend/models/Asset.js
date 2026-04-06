const mongoose = require('mongoose')

// main asset schema
const assetSchema = new mongoose.Schema({
  asset_name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Furniture']
  },
  serial_number: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Available', 'Allocated', 'Damaged'],
    default: 'Available'
  },
  // null when not assigned to anyone
  assigned_to: {
    type: String,
    default: null
  }
}, { timestamps: true })

module.exports = mongoose.model('Asset', assetSchema)
