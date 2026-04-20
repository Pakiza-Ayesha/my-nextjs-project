import React from 'react'

function StateCard({ number, lable ,extraClass }) {
  return (
    <div className={` ${extraClass} hover:border-[1px] z-10 hover:border-[#7D0158] duration-[0.3s] hover:-translate-y-[10px] relative border w-[23%] h-[350px] border-gray-700  p-10  flex flex-col justify-between bg-black/40 backdrop-blur-sm`}>
      <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-gray-400"></div>
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-gray-400"></div>
      <div className="">
        <img src="/images/users.svg" className=' w-[40px] rounded-full p-[5px] border-[1px] border-white ' alt="" />
      </div>
     <div className="">
      <h2 className='text-[56px] text-white '>{number}</h2>
      <p className='text-[14px] text-[#ffffffe6] tracking-[3px] font-bold uppercase'>{lable}</p>
     </div>
    </div>
  )
}

export default StateCard