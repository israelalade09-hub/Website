import React from 'react'
import  { useState }from 'react';

const ComplexForm = () => {
    const [User, setUser] = useState({
        name:"",
        email:"",
        location:"",
    });
    const handleChange = (e) => {
        console.log(e.target.name, e.target.value);
        setUser({
            ...User,
            [e.target.name]: e.target.value,
        }); 
    };

    const handleSubmit = (e) => {
        e.preventDefault(); 
        console.log("Form submitted", User);
    }

        



  return (
<div onSubmit={handleSubmit} class="flex items-center justify-center min-h-screen bg-gray-100">

  <div class="bg-white shadow-lg rounded-xl p-6 w-80">
    <h2 class="text-xl font-semibold text-gray-800 mb-4 text-center">Register With Us</h2>

    <form class="space-y-4">
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
        <input 
          type="text" 
          placeholder="Full Name"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          id='name'
          name='name'
          value={User.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
        <input 
          type="email" 
          placeholder="Email Address"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          id='email'
          name='email'
          value={User.email}
          onChange={handleChange}
        />
      </div>

      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
        <input 
          type="text" 
          placeholder="Enter Your Address"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          id ='location'
            name='location'
            onChange={handleChange}
          value={User.location}
        />5
      </div>

      
      <button 
        type="submit"
        class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg hover:opacity-90 transition duration-200"
      >
        Register
      </button>
    </form>
  </div>
  </div>

  )
  
}

export default ComplexForm;