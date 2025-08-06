const StudentModel = require('../models/student')


async function addUser(req,res){

    const payload = req.body

    const NewStudent = await StudentModel.create(payload)

    res.json({
        status: 201,
        message: "student created",
        data: NewStudent
    })
}

async function allUser(req,res){
    const AllStudent = await StudentModel.find()

    res.json({
        status: 200,
        data: AllStudent
    })
}

async function singleUser(req,res){
      const {id} = req.params;

    const Singlesudent = await StudentModel.findOne({ _id: id })

    res.json({
        status: 200,
        data: Singlesudent
    })

}

async function updateUser(req,res){
    const {id} = req.params;
    const payload = req.body

const updateStudent = await StudentModel.findByIdAndUpdate(id, payload,{new: true})

res.json({
        status: 200,
        data: updateStudent
    })

}

async function deleteUser(req,res){
    const {id} = req.params;

const delStudent = await StudentModel.findByIdAndDelete(id)

res.json({
        status: 200,
        data: delStudent
    })

}


module.exports = {addUser, allUser, singleUser, updateUser, deleteUser}