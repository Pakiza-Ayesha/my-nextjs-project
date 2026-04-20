import Link from 'next/link'
import React from 'react'

function NavLink({href, children}) {
  return (
    <div>
      <Link href={href} className='text-[#ffff] active:border-b-[2px] active:border-white  text-[16px] hover:text-[#0066ff] duration-300' >{children}</Link>
    </div>
  )
}

export default NavLink