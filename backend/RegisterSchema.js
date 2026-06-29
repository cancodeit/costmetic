const mongoose=require('mongoose');
const registerUserSchema=new mongoose.Schema({
 	name:String,
 	email:String,

	});
module.exports=mongoose.model("users",registerUserSchema);
