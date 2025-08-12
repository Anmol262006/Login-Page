const mongoose = require('mongoose');



const ownerSchema = mongoose.Schema({
    fullname : {
        type : String,
        required : true
    } , 
    age : {
        type : Number,
        required : true
    } ,
    email : {
        type : String,
        required : true,
        unique : true
    } , 
    password : {
        type : String,
        required : true
    } , 
 
    
    picture : {
        type : String
    },

    gstin : {
 type : String
    }
})


module.exports = mongoose.model('owner' , ownerSchema);