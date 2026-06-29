import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

function ProductPayment() {

  const {id} =useParams();
  const [data,setData]=useState([]);

  const getData=async()=>{
    const res=await axios.get(`http://localhost:5000/pay/${id}`);
      setData(res.data);
      console.log(res.data);
                  console.log(data.productPrice)

  }
  

  useEffect(()=>{

    getData();
  },[]);


   const options={
            key:"rzp_test_T4z3Qe2t1R7O1z",
            amount:data?.productPrice*100,
            currency: "INR",
            name: "Costmetic",
            description: "Costmetic Transaction",
            image: "https://your-logo-url.com/logo.png",

            handler:function (response) {
            alert(`Payment ID: ${response.razorpay_payment_id}`);
            },
            prefill: {
                 name: "Test User",
                email: "test@example.com",
                contact: "9999999999"
            },
            notes: {
                 address: "Corporate Office"
                },
            theme: { 
                color: "#3399cc"
                }

        }

    
           
  const rzp = new window.Razorpay(options);
      rzp.open();
   
    

  return (  
    <div>
    
      
      
    </div> 
  )
}

export default ProductPayment
