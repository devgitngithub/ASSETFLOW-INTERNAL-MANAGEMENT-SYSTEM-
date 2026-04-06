const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

// routes
const assetRoutes = require('./routes/assets')
const allocationRoutes = require('./routes/allocations')
const dashboardRoutes = require('./routes/dashboard')

app.use('/api/assets', assetRoutes)
app.use('/api/allocations', allocationRoutes)
app.use('/api/dashboard', dashboardRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'api is running' })
})

// basic error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ success: false, message: 'something went wrong' })
})

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/assetflow'

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('mongodb connected')
    const PORT = process.env.PORT || 5000
    app.listen(PORT, () => console.log(`server started on port ${PORT}`))
  })
  .catch(err => {
    console.error('db connection failed:', err.message)
    process.exit(1)
  })
