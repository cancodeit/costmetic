import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './HomePage'
import Login from './Login'
import ProductPayment from './ProductPayment'
import BestDeal from './BestDeal'

function RouterPage() {
  return (
    <div>

        <Routes>
            <Route path='/home' element={<HomePage/>}/>
            <Route path='/' element={<Login/>}/>
            <Route path='/pay/:id' element={<ProductPayment/>}/>
            <Route path='/bestdeal' element={<BestDeal/>}/> 
   
        </Routes>

      
    </div>
  )
}

export default RouterPage
