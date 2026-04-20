import React from 'react'

function Banner() {
  return (
    <div className='pt-[150px]'>
  <div className="h-[500px] bg-cover bg-center flex items-center justify-center text-white"
       style={{backgroundImage: "url('./images/bg.jpg')"}}
       >
            <h1 className='uppercase text-[120px] items-center tracking-[30px] font-semibold text-white'>Ladybird</h1>
      
       </div>

    </div>
  )
}

export default Banner