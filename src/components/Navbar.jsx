import React from 'react'

const Navbar = () => {
  return (
    <div className='py-3'>
        <div className='max-w-7xl mx-auto flex items-center px-6 md:px-0 justify-between'>
            {/**logo */}
            <h1 className='md:text-3xl text-2xl font-bold'>Agency</h1>
            {/**menu */}
            <nav className='hidden md:block'>
                <ul className='flex gap-9 items-center text-xl font-semibold text-gray-800'>
                    <li className='cursor-pointer'>Home</li>
                    <li className='cursor-pointer'>Service</li>
                    <li className='cursor-pointer'>Contact</li>
                    <li className='cursor-pointer'>Help</li>
                </ul>
            </nav>
            <div className='hidden md:flex gap-7 items-center'>
                <button className='text-[#008080]'>Sign in</button>
                <button className='bg-[#008080] text-white px-4 py-2 rounded-sm'>Get Started</button>
            </div>
        </div>
    </div>
  )
}

export default Navbar