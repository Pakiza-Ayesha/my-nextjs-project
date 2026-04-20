import React from 'react'

function List({name, percent}) {
  return (
    <div>

          <div className="mb-[12px] items-center justify-between flex">
            <span className='text-white text-[18px] font-bold uppercase tracking-[2px]'>{name}</span>
            <span className='text-[18px] stroke-text font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent'>{percent}</span>
          </div>
          <div className=""></div>

         
    </div>
  )
}

export default List