import { Mail } from 'lucide-react'
import React from 'react'
import HeroImage from "../assets/background.jpg"
const Hero = () => {
  return (
    <div>
      <div className='max-w-7xl h-[650px] p-6 md:p-0 mx-auto grid md:grid-cols-2 gap-6 md:gap-0 justify-center items-center'>
        {/**text */}
        <div className='md:space-y-7 space-y-4'>
          <h1 className='md:text-7xl text-4xl font-bold drop-shadow-sm'>Navigating the <span className='text-[#008080]'>Global</span> <br/> financial landscape</h1>
          <p>Lorem ipsum dolor sit amet, consectetur <br/>
          adipisicing elit. Maiores, enim officia ullam <br/>
          quasi vel dolore eos, maxime repellendus fugiat omnis <br/>
          in accusantium asperiores cum molestias? Inventore delectus veniam ea aliquid.</p>
          <div className='flex md:gap-4 gap-2 items-center'>
             <div className='flex items-center md:gap-5 gap-2 shadow px-4 py-2'>
               <Mail className='text-gray-500'/>
               <input type="text" placeholder='Your Email Address' className='w-[150px] md:w-[250px]'/>
             </div>
             <button className='bg-[#008080] text-white px-2 py-2 rounded-sm'>Get Started</button>
          </div>
        </div>
        {/**Image */}
        <div>
          <img src={HeroImage} className='w-[600px]' alt="" />
        </div>
      </div>
    </div>
  )
}

export default Hero