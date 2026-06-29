const mongoose=require("mongoose")
const dotenv=require("dotenv")
dotenv.config();

async function connectMongo(){
    try{
      await mongoose.connect(process.env.MONGODB_URL,{
        dbName:"costmetic"
      });

      console.log("mongodb connected");
    console.log("Database:", mongoose.connection.name);



    } catch(error){
        console.log(error)
    

    }
}

module.exports=connectMongo