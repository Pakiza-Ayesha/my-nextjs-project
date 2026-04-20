import React from 'react'
import NavLink from '../atoms/NavLink'

function Navbar() {
  return (
    <div className='flex gap-6'>
      <NavLink href='/'>Home</NavLink>
      <NavLink href='/'>Author</NavLink>
      <NavLink href='/'>Services</NavLink>
      <NavLink href='/'>Projects</NavLink>
      <NavLink href='/'>Blog</NavLink>
      <NavLink href='/'>About</NavLink>
      <NavLink href='/'>Contact Us</NavLink>
    </div>
  )
}

export default Navbar