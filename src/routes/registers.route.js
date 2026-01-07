let router = require('express').Router()

let registerUser = require('../controllers/register.controllers');

router.post('/register', registerUser);
module.exports = router