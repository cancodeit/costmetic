const express=require("express")
const app=express();
const productSchema=require("./ProductsSchema")
const registerSchema=require("./RegisterSchema")
const bestdealSchema=require("./BestDealSchema")
const conectdb=require("./DB")
const cors=require('cors'); 

conectdb();

	app.use(cors());
	app.use(express.json());

app.get("/bestdeal",(re,res)=>{
    bestdealSchema.find({})
    .then(deal=>{
        res.json(deal)
        console.log("deals data", deal)
    })

})

app.get("/pay/:id",(req,res)=>{

     const id = req.params.id;

        bestdealSchema.findById(id)
    .then(deal=>{
        res.json(deal)
        console.log("deals data", deal)
    })


})
    
app.post("/register",(req,res)=>{
    const {name,email}=req.body;
    const newUser=new registerSchema({name,email});
    newUser.save();
    console.log("register success");

});

app.post("/login",async(req,res)=>{

    const {email,password}=req.body;
    const userexit=await registerSchema.findOne({email});

    if(userexit){

        if(userexit.password===password){
            res.json({message:"success",
                user:{
                    id:userexit._id,
                    name:userexit.name,
                    email:userexit.email 
                }
            });
        }else{
            res.json({message:"incorrect"})
        }

    }else{
        res.json({message:"usernotexist"})
        console.log("user not exit")
    }

})




productSchema.find({})
.then(productData=>{console.log("products",productData)})



app.get("/",async(req,res)=> {  
await productSchema.find({})
.then(productData=>{
    res.json(productData);
    console.log("products",productData)})


})
app.get("/api",(req,res)=>{
    res.send("Mern Project")
});

tree=()=>{
    console.log("port is running")
}

const port=5000;
app.listen(port,tree);