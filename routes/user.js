const express = require('express');
const UserModel = require('../models/user')
const route = express.Router()


route.post('/', async (req,res) => {
    const payload = req.body;

    const NewUser = await UserModel.create(payload)

    res.json({
        status: 201,
        message: "User created",
        data: NewUser
    })
})



route.get('/', async (req,res) => {
    const AllUser = await UserModel.find()

    res.json({
        status: 200,
        message: "All User",
        data: AllUser
    })
})



route.get('/:id', async (req,res) => {
    const {id} = req.params
    const SigleUser = await UserModel.findOne({_id:id})

    res.json({
        status: 200,
        message: "Single User",
        data: SigleUser
    })
})

route.delete('/:id', async (req,res) => {
    const {id} = req.params
    const DeleteUser = await UserModel.findByIdAndDelete(id)

    res.json({
        status: 200,
        message: "Delete User",
        data: DeleteUser
    })
})

route.put('/:id', async (req,res) => {
    const {id} = req.params;
    const payload = req.body

const UpdateUser = await UserModel.findByIdAndUpdate(id, payload,{new: true})

res.json({
        status: 200,
        data: UpdateUser
    })

})















module.exports = route