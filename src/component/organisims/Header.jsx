import React from 'react'
import Navbar from '../moleculus/Navbar'

function Header() {
  return (
    <div className='flex justify-between mx-27 my-8 items-center'>
        <h3 className='text-white text-[28px] '>LadyBird</h3>
        <Navbar/>
        <button className=' relative text-white bg-transparent border-solid border-[1px] rounded-[30px] px-[28px] py-[7px] cursor-pointer text-[18px]  '>Free Quotes</button>


    </div>
  )
}

export default Header