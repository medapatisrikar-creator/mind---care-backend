const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mindcare')
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err))

// Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/resources', require('./routes/resources'))
app.use('/api/sessions', require('./routes/sessions'))
app.use('/api/groups', require('./routes/groups'))
app.use('/api/forum', require('./routes/forum'))
app.use('/api/admin', require('./routes/admin'))

app.get('/api', (req, res) => {
    res.json({ message: 'MindCare API is running' })
})

// Start server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
