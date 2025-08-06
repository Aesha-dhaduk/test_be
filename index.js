const express = require("express")
const fs = require('fs')
const users = require('./MOCK_DATA.json')
const { default: mongoose, Schema } = require("mongoose")
const { type } = require("os")
const { timeStamp } = require("console")
require('dotenv').config()
const StudentRoutes = require('./routes/student')
const authRoutes = require("./routes/auth")
const UserRoutes = require('./routes/user')
const authRoutes1 = require('./routes/auth1')



const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}));//join fronted and backend

app.set("view engine", "ejs")//ejs




mongoose.connect(process.env.DB_CONNECTION_STRING).then(() => {
    console.log("DB CONECTED SUCCESSFULLY");   
}).catch((err) => {
    console.log(err);
    
})

app.get("/", (req,res) => {    //ejs
    res.render("index", req.query)
})

app.get('/register', (req,res) => {//ejs register
    res.render('register', req.query)
})

app.get('/login', (req,res) => {//ejs login
    res.render('login', req.query)
})


app.use('/user',UserRoutes)
app.use('/student', StudentRoutes)
app.use('/user', authRoutes)
app.use('/user1',authRoutes1)




















// app.get('/user', (req, res) => {
//     // const users = fs.readFileSync('./MOCK_DATA.json', 'utf-8')

//     res.json({
//         status: 200,
//         message: "All users fetch",
//         data: users
//     })
// })

// app.get('/user/:id', (req,res) => {
//     const {id} = req.params

//     // const users = fs.readFileSync('./MOCK_DATA.json', 'utf-8')

//     // const user = JSON.parse(users)

//     const singleUser = users.find((ele) => ele.id === Number(id))

//     res.json({
//         status: 200,
//         message: "All users fetch",
//         data: singleUser
//     })

// })

// app.delete("/user/:id", (req,res) => {
//     const {id} = req.params

//     const filterData = users.filter((ele) => ele.id !== Number(id))

//     res.json({
//         status: 200,
//         message: "delete user",
//         data: filterData
//     })

// })

// app.put('/user/:id', (req,res) => {
//     const {id} = req.params

//     const payload = {
//         id: Number(id),
//         first_name: "jbs",
//         last_name: "it",
//         email: "jbs@gmail.com",
//         gender: "female"
//     }

//     const filterData = users.filter((el) => el.id !== Number(id))

//     const updateuser = [...filterData, payload]

//     res.json({
//         status: 200,
//         message: "updated user",
//         data: updateuser
//     })

// })

// app.post('/user', (req,res) => {
//     // res.send(req.body)
//     console.log(req.body);
    
//     const payload = req.body

//     const filterData = [...users, payload]

//     res.json({
//         status: 200, 
//         message: "user add",
//         data: filterData
//     })
// })

app.listen(process.env.PORT, () => {
    console.log("server is running");
    
})