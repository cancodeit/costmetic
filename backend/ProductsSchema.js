const mongoose=require("mongoose");

const pSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
}); 

module.exports=mongoose.model("products",pSchema);