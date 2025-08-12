const mongoose = require('mongoose');



const ProductSchema = mongoose.Schema({
    image : {
        type : String,
        required : true
    } , 
    name : {
        type : Number,
        required : true
    } ,
    price : {
        type : Number,
        required : true,
       
    } , 
    discount : {
        type : String,
       default : 0
    } , 
    bgColor :{
        type : String,
     
    } , 
    panelColor : {
        type : String,
        
    } , 
    textColor: {
     type : String , 
    
    } , 
  
})


module.exports = mongoose.model('Product' , ProductSchema);