import React from 'react'
import config from "../assets/config.png"
import disway from "../assets/disway.jpg"
import fortinet from "../assets/fortinet.png"
import ingram from "../assets/ingram.png"
import microsoft from "../assets/microsoft.png"
const Companies = () => {
  return (
    <div className='mt-20 p-6 md:p-0'>
        <div className='max-w-7xl mx-auto flex flex-wrap items-center gap-4 md:gap-0 md:grid md:grid-cols-6 grayscale-100'>
            <img src={config} alt="" className='w-[100px] md:w-[150px]' />
            <img src={disway} alt="" className='w-[100px] md:w-[150px]' />
            <img src={fortinet} alt="" className='w-[100px] md:w-[150px]' />
            <img src={ingram} alt="" className='w-[100px] md:w-[150px]' />
            <img src={microsoft} alt="" className='w-[100px] md:w-[150px]' />
        </div>
    </div>
  )
}

export default Companies