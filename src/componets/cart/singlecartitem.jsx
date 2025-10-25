import React from 'react'

const SingleCartItem = ({ img, id, name, price }) => {
  return (
    <div className="flex justify-between items-center my-4 border-b-2 pb-4">
        <img src={img} alt={name} className="w-20 h-20 object-cover rounded-lg" />
        <div className='flex justify-end flex-col'>   
          <h2 className="text-lg font-semibold">{name}</h2>
          <p className="text-gray-600">{price}</p>
        <button className="custom-btn mt-2.5">Remove</button>
        </div>
    </div>

  )
}

export default SingleCartItem