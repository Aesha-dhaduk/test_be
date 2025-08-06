const express = require('express')
const { addUser, allUser, singleUser, deleteUser, updateUser } = require('../controllers/student')

const route = express.Router()

route.post('/',  addUser)

route.get('/',  allUser)

route.get('/:id', singleUser)

route.delete('/:id',  deleteUser)

route.put('/:id',  updateUser)

module.exports = route