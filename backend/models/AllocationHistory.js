const mongoose = require('mongoose')

// keeps track of every allocate/return event
const allocationHistorySchema = new mongoose.Schema({
  asset_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset',
    required: true
  },
  asset_name: String,
  serial_number: String,
  employee_name: {
    type: String,
    required: true
  },
  action: {
    type: String,
    enum: ['Allocated', 'Returned']
  },
  action_date: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

module.exports = mongoose.model('AllocationHistory', allocationHistorySchema)
