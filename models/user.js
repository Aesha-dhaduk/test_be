const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    fname:{
        type:String
    },
    lname:{
        type:String
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    contact:{
        type:String,
        require:true,
        unique:true
    },
    gender:{
        type:String,
        require:true
    }
},{timestamps: true})

module.exports = mongoose.model('user',UserSchema)