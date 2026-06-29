import axios from 'axios';
import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'


function Login() {
    
     const [email,setemail]=useState();
    const [password,setpassword]=useState();
    const navigate=useNavigate()

    const handleclick=async(event)=>{
        event.preventDefault();

        try {
        
           const a=await axios.post("http://localhost:5000/login",{email,password});
          
         if(a?.data?.message=="success"){
         alert("Login success");
         navigate("/home")

         }else if(a?.data?.message=="incorrect"){
            alert("password incorrect")
         } else if(a?.data?.message=="usernotexist"){
          alert("user not exist");
         }
        
        } catch (error) {
        console.log(error)  
        }
         
    }


    const handleEmailChange=(event)=>{
        setemail(event.target.value);
    }
    const handlePasswordChange=(event)=>{
        setpassword(event.target.value);
    } 
  return (
    <div>

        <input type='email' placeholder='Email' onChange={handleEmailChange}/>
    	<input type='password' placeholder='Password' onChange={handlePasswordChange}/>
        <button onClick={handleclick}>Login</button>
    
    </div>
  )
} 

export default Login;
