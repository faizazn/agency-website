import React from 'react'
import Expert from "../assets/expert.png"
import Line from "../assets/line.png"

const Expertise = () => {
  return (
    <div className='my-20'>
        <div className='max-w-7xl mx-auto grid p-6 md:p-0 md:grid-cols-2 gap-28 items-center'>
            {/**text */}
            <div className='space-y-7'>
                <div className='flex gap-5 items-center'>
                    <h3 className='bg-[#e3eeee] text-[#008080] font-bold px-3 py-1'>OUR EXPERTISE</h3>
                    <img src={Line} alt="" />
                </div>
                <div className='space-y-7'>
                    <h1 className='md:text-5xl text-3xl font-bold'>Transforming Finances <br/>
                    With Strategic Wealth <br/> Management</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                       Reprehenderit omnis illo labore non nobis sit porro perferendis 
                       voluptates nulla impedit dignissimos sapiente sint eveniet dolor 
                       unde excepturi, ipsam, nesciunt praesentium.</p>
                       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates accusantium corrupti minus id.</p>
                </div>
                <button className='p-2 border-2 border-gray-400'>Explore Services</button>
            </div>
            {/**Image */}
            <div className='bg-[#E0F8F8] rounded-br-4xl rounded-tl-4xl'>
                <img src={Expert} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Expertise