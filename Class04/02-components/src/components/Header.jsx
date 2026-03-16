import React from 'react'
import logo from "../../../../Class3/02-components/src/assets/logo.png";
import "./Header.css"

const Header = () => {
  return (
    <>
      <nav>
        <div  className="logo">
          <img style={{width:"70px"}} src={logo} alt="" />
        </div>
        <ul>
          <li className='active'>Home</li>
          <li>Coffee</li>
          <li>Tea</li>
          <li>Cakes To Go </li>
          <li>Cafe Menu</li>
          <li>Our Stores</li>
          <li>About Us</li>
          <li>|</li>
        </ul>
      </nav>
    </>
  )
}

export default Header
