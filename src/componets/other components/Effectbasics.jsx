import React from 'react'
import { useEffect,useState } from 'react'

const Effectbasics = () => {
    const [value, setvalue] = useState(0)
    
    const [loadedMessage, setLoadedMessage] = useState('')

    useEffect(() => {
      document.title = `Number of clicks: ${value}`;
 }, [value]);
 useEffect(() => {
    console.log("Component mounted");
 }, []);

    
    useEffect(() => {
      const id = setTimeout(() => {
        setLoadedMessage('Data Loaded!')
      }, 200)
      return () => clearTimeout(id)
    }, [value])
  
    return (
        <div className='w-[600px] h-[400px] my-10 shadow-2xl'>
            <h1 className='text-center text-4xl'> USE EFFECT BASICS</h1>
            <h1> value : {value}</h1>
            {/* render the message without changing original layout */}
            {loadedMessage && <p className='text-center mt-4'>{loadedMessage}</p>}
            <button onClick={() => setvalue(value + 1)} className="custom-btn">change value</button>
        </div>
  )
}

export default Effectbasics