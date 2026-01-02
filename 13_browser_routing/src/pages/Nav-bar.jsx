import React from 'react'
import { Link } from 'react-router-dom'
const NabBar = () => {
  return (
    <div>
        <div className='bg-gray-700 h-20 w-full flex justify-around '>
        <h1 className='text-center pt-7 text-white'>This is navbar</h1>
        <div className='flex  items-center justify-center gap-10'>
          {/* <a className='px-5 py-2 bg-green-400 rounded' href="/">Home</a>
          <a className='px-5 py-2 bg-green-400 rounded' href="/about">About</a>
          <a className='px-5 py-2 bg-green-400 rounded' href="/contact">Contact</a> */}
          <Link className='px-5 py-2 bg-green-400 rounded' to='/'> HOME</Link>
          <Link className='px-5 py-2 bg-green-400 rounded' to='/about'> About</Link>
          <Link className='px-5 py-2 bg-green-400 rounded' to='/contact'> Contact</Link>
        </div>
      </div>
      
    </div>
  )
}

export default NabBar
