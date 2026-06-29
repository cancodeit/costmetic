import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './BestDeal.css'
import { useNavigate } from 'react-router-dom';

function BestDeal() {

    const  [data,setdata]=useState([]);
    const navigate=useNavigate();


    const getData=async()=>{
        const result=await axios.get("http://localhost:5000/bestdeal")
        setdata(result.data)
    }

    useEffect(()=>{
        getData();
    },[])

    const goToPayment=(id)=>{
        navigate(`/pay/${id}`)

    }

  return (
    <div className='best-deal-container'>      

        { 
            data.map((cat)=>(
                <div className='deal-container'>
                <img src={cat.productImage} className='deal-image'/>
                <h1>{cat.productTitle}</h1>
                <h2>{cat.productPrice}</h2>
                <button className='buy-now-btn' onClick={()=>{goToPayment(cat._id)}}>Buy Now</button>

                </div>     

            ))
        }
        
    </div>
  )
}

export default BestDeal
