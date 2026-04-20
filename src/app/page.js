import Navbar from '@/component/moleculus/Navbar'
import Banner from '@/component/organisims/Banner'
import Cards from '@/component/organisims/Cards'
import Header from '@/component/organisims/Header'
import PercentList from '@/component/organisims/PercentList'
import Skill from '@/component/organisims/Skill'
import React from 'react'

function page() {
  return (
    <div className='bg-black'>
      <Header/>
      <Banner/>
      <Cards/>
      <Skill/>
      <PercentList/>

    </div>
  )
}

export default page