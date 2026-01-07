const Register = require('../models/register.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { sendWelcomeEmail } = require('../services/register.service')

const SECRETKEY = process.env.SECRETKEY || 'changeme'

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!email || !password || !name) return res.status(400).json({ msg: 'Missing fields' })
        let user = await Register.findOne({ email })
        if (user) return res.status(400).json({ msg: 'User already exists' })

        const hashedPassword = await bcrypt.hash(password, 10)
        await Register.create({ name, email, password: hashedPassword })
        res.status(201).json({ msg: 'User registered successfully' })

        // Send welcome email (fire-and-forget)
        sendWelcomeEmail(name, email)
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }
}

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await Register.findOne({ email })
        if (!user) return res.status(400).json({ msg: 'Invalid credentials' })

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' })

        const token = jwt.sign({ userId: user._id, email: user.email }, SECRETKEY, { expiresIn: '1h' })
        res.json({ token })
    } catch (err) {
        res.status(500).json({ msg: err.message })
    }
}
