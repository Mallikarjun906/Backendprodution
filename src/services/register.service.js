const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
})

exports.sendWelcomeEmail = (name, email) => {
  const mailOptions = {
    from: process.env.GMAIL_USER,
    to: email,
    subject: 'Registration Successful',
    html: `<h2>Welcome ${name}!</h2><p>Your registration was successful.</p>`
  }
  transporter.sendMail(mailOptions, (err, info) => {
    if (err) console.error('Email error:', err.message)
    else console.log('Signup email sent:', info.messageId)
  })
}