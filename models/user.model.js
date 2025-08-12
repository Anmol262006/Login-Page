const mongoose = require('mongoose');



const userSchema = mongoose.Schema({
    fullname: {
        type : String,
        required : true
    } , 
    age: {
        type : Number,
        required : true
    } ,
    email: {
        type : String,
        required : true,
        unique : true
    } , 
    password: {
        type : String,
        required : true
    } , 
    cart:{
        type : Array,
        default : []
    } , 
   
    orders: {
     type : Array , 
     default : []
    } , 
    contact: {
        type : String , 
    
    } , 
    picture: {
        type : String
    }
})


module.exports = mongoose.model('user' , userSchema);