import React from 'react'

function SkilBox({lable, number, extraClass , src}) {
  return (
         <div className={` ${extraClass} hover:scale-105 hover:transition-all duration-300 flex flex-col items-left  hover:-translate-y-[10px] relative shadow-[0_4px_30px_#ffffff24] border w-[284px] min-h-[450px] overflow-hidden border-[#ffffff1b] border-[1px] rounded-[16px]  p-[20px]  flex flex-col justify-between bg-[#fff1] backdrop-blur-sm`}>
      <div className="">
        <img src={src} className=' w-[50px] h-[50px] ' alt="" />
          <div className="absolute inset-0 before:absolute before:top-[-54px] before:left-[-54px] before:h-[150px] before:w-[150px] before:rounded-[50%] before:bg-[linear-gradient(135deg,#04badc66,#fff0)] "></div>

      </div>
     <div className="">
      <h3 className=' pb-[30px] text-[20px] font-bold text-[#c9c9c9] '>{number}</h3>
      <p className='text-[16px] text-[#ffffffe6] font-normal'>{lable}</p>
      <button className='mt-[30px] hover:bg-gradient-to-r from-pink-500 to-purple-600  text-white hover:scale-105 transition-all duration-300 py-[6px] pl-[14px] pr-[6px] cursor-pointer bg-transparent border-[1px] text_white border-[#ffff] rounded-[30px] flex items-center justify-between w-[100%] text-[16px] font-bold'>Learn More</button>
     </div>
    </div>
  )
}

export default SkilBox