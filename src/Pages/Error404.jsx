import React from 'react'
import { Link } from 'react-router-dom'

const Error404 = () => {
  return (
    <div className='align-items-center'>
        <h1 className='Text-4xl'> 
            Error 404
            
        </h1>
        <p>
            Page not found
        </p>
        
        <Link to='/Home' className='underline'>
            Go to Home
        </Link>
        
    </div>
  )
}

export default Error404;