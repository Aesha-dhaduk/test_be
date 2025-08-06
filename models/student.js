    const mongoose = require('mongoose')

    const StudentSchema = mongoose.Schema({
        firstName:{
            type: String
        },
        lastName: {
            type: String
        }, 
        email: {
            type: String,
            unique: true,
            require: true
        }, 
        contact: {
            type: String,
            unique: true,
            require: true
        },
        password: {
            type: String,
            require: true
        }
    }, {timestamps: true})

    module.exports = mongoose.model('Student', StudentSchema)