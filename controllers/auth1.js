const bcrypt = require('bcryptjs')
const StudentModel1 = require('../models/student')

async function register1(req,res){

    const payload = req.body;

    const hashpassword = await bcrypt.hash(req.body.password ,10)

    const user1 = await StudentModel1.create({
        ...payload,password : hashpassword
    })

    res.json({
        status : 200,
        message: "user1 registered successed",
        DataTransfer:user1
    })

}

async function login1(req,res){

    const payload = req.body;

    const {email,password} = req.body

    const user1 = await StudentModel1.findOne({email})
    if(!user1){
        res.send("email is not valid")
    }

    const hashpassword = await bcrypt.compare(password,user1.password)
    if(!hashpassword){
        res.send("password is not valid")
    }

    res.json({
        status:200,
        message:"login successfully",
        data:user1
    })


}

module.exports = {register1,login1}