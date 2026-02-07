import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex gap-5 text-xl px-4 py-4 font-bold'>
      <NavLink
        to="/"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'white'
        })}
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'white'
        })}
      >
        About
      </NavLink>

      <NavLink
        to="/product"
        style={({ isActive }) => ({
          color: isActive ? 'red' : 'white'
        })}
      >
        Product
      </NavLink>
    </div>
  )
}

export default Navbar

