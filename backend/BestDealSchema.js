const mongoose=require("mongoose");

const bestdeal=new mongoose.Schema({
    productImage:String,
    productTitle:String,
    productPrice:String
})
module.exports=mongoose.model("bestdeals",bestdeal);