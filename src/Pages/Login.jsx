import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'


const login = () => {
    const redirect = useNavigate()
    const [email , setemail] = useState('')
    const [password , setpassword] = useState('')
    const [FullName , setFullName] = useState('')
    const [error , seterror] = useState('')
    const handlesubmit = (e) => {
        e.preventDefault()
        if (email== 'john@gmail.com' && password=='1234' && FullName== 'john') {
            redirect('/About')
            seterror ('')
            
        }else{
            seterror ('Wrong credentials')
            
        }
    };
  return (
      
    
        <div  class="bg-blue-600 shadow-lg rounded-xl p-6 w-80 mx-auto mt-40">
      <h2 class="text-xl font-semibold text-gray-800 mb-4 text-center">Register With Us</h2>

     <form onSubmit={handlesubmit} class="space-y-4">
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input 
          type="text" 
          placeholder="Full Name"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          id='name'
          name='FullName'
          value={FullName}
          onChange={(e) => setFullName(e.target.value)} 
          
          
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
        <input 
          type="email" 
          placeholder="Email Address"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          id='email'
          value={email}
          name='email'
          onChange={(e) => setemail (e.target.value)}
         
        />
      </div>

      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
        <input 
          type="password" 
          placeholder="Enter Your password"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          id ='password'
            name='password'
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            
        />
      </div>

      <p className='text-red-500 text-2xl italic '>{error}</p>
      <button 
        type="submit"
        class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg hover:opacity-90 transition duration-200"
      >
        Register
      </button>
      </form>
     </div>
    
  )
}

export default login