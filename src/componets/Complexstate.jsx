import React from 'react'
import { useState } from 'react'

const Complexstate = () => {
  const [User, setUser] = useState({
    name: 'John Doe',
    age: 30,
    location: "Lagos"
  });

  const handleuserchange = () => {
    setUser({...User, location: "Abuja"});
  }

  const [products, setproducts] = useState([
    {id: 1, name: "Laptop", price: 1500},
    {id: 2, name: "Phone", price: 800},
    {id: 3, name: "Tablet", price: 600},
  ]);

  const clearcart = () => {
    setproducts([]);
  }
  return (
    <div className='text-center mt-10'>
      <h1 className='text-4xl'>COMPLEX STATE</h1>
      <p className= 'text-2xl'>My name is {User.name}</p>
      <p className= 'text-2xl'>my age is {User.age}</p>
      <p className= 'text-2xl'>my location is {User.location}</p>

      <button className ="custom-btn" onClick={handleuserchange}>Change user</button>
      <button className ="custom-btn" onClick={clearcart}>Clear cart</button>

      {products.map((product) => (
        <li key={product.id}> {product.name} - ${product.price}</li>
      ))}
    </div>
  )
}

export default Complexstate