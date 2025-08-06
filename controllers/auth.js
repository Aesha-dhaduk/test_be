const bcrypt = require('bcryptjs')
const StudentModel = require('../models/student')
const jwt = require('jsonwebtoken')

async function register(req,res){
    const payload = req.body;
// console.log(req.body.password);

    const hashPassword = await bcrypt.hash(req.body.password, 10)

    const user = await StudentModel.create({
        ...payload, password: hashPassword
    })

    res.json({
        status: 200,
        message: "registed Done",
        data: user
    })
}

async function login(req,res){
    const {email,password} = req.body
    const payload = req.body

    const user = await StudentModel.findOne({email})

    if(!user){
        res.send("email id is not valid !!")
    }

    const hashPassword = await bcrypt.compare(password, user.password)

    if(!hashPassword){
        res.send("password is wrong")
    }

    const token = jwt.sign({
        id: user._id,
        firstName: user.firstName,
        email: user.email
    },process.env.JWT_TOKEN)

    res.cookie('auth', token)

    res.json({
        status: 200,
        message: "login succsessfully",
        // data: user
        token
    })
}

module.exports = {register,login}