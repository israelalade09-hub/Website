import React from 'react'
import { useState } from 'react'

const Simplestate = () => {
  const [word, setword] = useState("hello");
  const [count , setcount] = useState(0);
   const handlecount = () => {
    setcount(count + 1);
  }

  return (
    <div className='bg-gray-200'>
      <p>{word}</p>
      <button  className='custom-btn' onClick={() => setword("Goodbye")}>change text</button>
      <button  className='custom-btn' onClick={handlecount}>Add 1</button>
      <p>Count: {count}</p>
    </div>
  )
}

export default Simplestate    