import React from 'react'
import StateCard from '../moleculus/StateCard'


function Cards() {


    return (

        <section className=" w-[100%] overflow-hidden py-20 px-10 relative">
            <div className="text-white flex justify-between items-center p-[25px]">
                <div className="">
                    <h3>About Me</h3>
                        <h1 className='title-text flex text-center uppercase gap-[7px] tracking-[4px] mb-[40px] text-[25px] font-bold'>Creative strategy for UNIQUE </h1>
                </div>
                <div className="text-center text-lg w-[600px] leading-relaxed mb-6">
                    <p>I'm a passionate full-stack developer with expertise in modern web technologies. I specialize in creating beautiful, responsive, and high-performance web applications that deliver exceptional user experiences.</p>
                </div>
            </div>
            <div className='flex justify-between overflow-hidden max-w-[1000px] w-[100%] mx-auto ' >
                <StateCard number={'8+'} lable={'experience'} />
                <StateCard extraClass={'mt-[185px]'} number={'8+'} lable={'experience'} />
                <StateCard number={'8+'} lable={'experience'} />
                <StateCard extraClass={'mt-[185px]'} number={'8+'} lable={'experience'} />
                <div className="bg z-0 absolute bottom-[-300px] right-[-300px] blur-3xl opacity-70 bg-gradient-to-r from-[#7D0158] to-[#7d015892] h-[700px] w-[700px] rounded-[100%] "></div>
            </div>

        </section>



    )
}

export default Cards