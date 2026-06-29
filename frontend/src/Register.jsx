import React, { useState } from 'react'
import axios from 'axios'

function Register() {

    const [name,setName]=useState();
    const [email,setEmail]=useState();

    const handleNameChange=(event)=>{
        setName(event.target.value);
        console.log(event.target.value);

    }

    const handleEmailChange=(event)=>{
        setEmail(event.target.value);
    }
    //Button Function
    const handleClick=(event)=>{
        event.preventDefault();
        const a=axios.post("http://localhost:5000/register",{name,email});
        alert("Register Success");

    }



  return (
    <div>
    <input type='text' placeholder='enter name' onChange={handleNameChange}/>
    <input type='email' placeholder='enter email' onChange={handleEmailChange}/>
    <button onClick={handleClick}>Register</button>

      
    </div>
  )
}

export default Register
