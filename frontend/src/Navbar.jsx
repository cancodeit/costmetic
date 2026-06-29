import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <div className='nav-container'>
      <nav>
        <li>
          <ul className='contain'>
            <Link to="/" className='text'>Login</Link>
            <Link to="/home" className='text'>Home</Link>
            <Link to="/addtocart" className='text'> Add to cart</Link>
          </ul>
        </li>
      </nav>
      
    </div>
  )
}

export default Navbar
