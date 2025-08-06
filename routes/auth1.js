const express = require('express')
const { register1, login1 } = require('../controllers/auth1')
const route = express.Router()

route.post('/register1',register1)

route.post('/login1',login1)

module.exports = route