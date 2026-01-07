const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { rateLimit } = require('express-rate-limit')

const app = express()
app.use(helmet())
app.use(cors())
app.use(express.json())

const statusrouter = require('./src/routes/status.routes')
const factrouter = require('./src/routes/fact.routes')
const productrouter = require('./src/routes/products.route')
const registerrouter = require('./src/routes/registers.route')

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000,
	max: 1000
})
app.use(limiter)

app.use('/', statusrouter)
app.use('/api', factrouter)
app.use('/v2', productrouter)
app.use('/auth', registerrouter)

module.exports = app