import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (

        <nav className='h-[80px] shadow-lg bg-blue-500 text-white flex justify-between items-center px-4'>
        <div>
            <h1 className='font-bold italic'>React.</h1>
        </div>
        <div className='flex gap-2.5'>
            <Link to='/Home'>
            <button className='custom-btn2'>HOME</button>
            </Link>
            
            <Link to='/about'>
            <button className='custom-btn2'>ABOUT</button>
            </Link>
            {/* <Link to='/login'>Login</Link> */}
            <Link to='/login'>
            <button className='custom-btn2'>LOGIN</button>
            </Link>
        </div>
        </nav>
       

  )
}

export default Nav