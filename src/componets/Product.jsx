import React from 'react'
import bags from '../assets/Images/bags.jpg'

const Product = ({ img, name, price }) => {
  
    
    

  return (
    <div className='product-card bg-white p-4 rounded-lg shadow-md border border-gray-200'>
        <img src={img} alt="product image" className=''/>
         <h2 className='text-4xl'>{name}</h2>
         <p className='text-2xl text-grey-200'>{price}</p>
         <button className='bg-green-500 text-white font-bold py-2 px-4 rounded-lg mt-2 shadow-md' >
           Remove
        </button>
    </div>
  ) 
}

export default Product