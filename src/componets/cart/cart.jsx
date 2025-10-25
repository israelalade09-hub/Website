import React, { use } from 'react'
import {products    } from '../cart/product.jsx'
import { useState } from 'react';
import Singlecartitem from './singlecartitem.jsx';

const Cart = () => {
    const [cart, setcart] = useState(products);
    
  return (
    <div className='w-[420px] h-[auto] rounded-lg shadow-2xl p-5 my-7 mx-auto'>
        <h1 className="text-center text-4xl my-4">Your bag</h1>
        <p className="my-3 text-purple-600">{cart.length} items left in cart</p>

        {cart.map((item) => (
            <Singlecartitem key={item.id} {...item} />
        ))}
        <div className="flex justify-between items-center text-2xl">

        </div>
        <button className="mx-auto bg-red-500 text-white font-bold py-2 px-4  rounded-lg mt-4">Clear Cart</button>
        
    </div>
  )
}

export default Cart