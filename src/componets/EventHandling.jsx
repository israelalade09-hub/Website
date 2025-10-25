import React from 'react'

const EventHandling = () => {
    const handleClick = () => {
        console.log('User clicked');
        ;
    }
    const handleClickagain = (name) => {
        console.log(`${name} clicked again`);
    }




  return (
    <div>
        <button className='bg-blue-500 text-white font-bold py-2 px-4 rounded-lg'  onClick={handleClick}>click ME</button>
        <button className='bg-red-500 text-white font-bold py-2 px-4 rounded-lg'  onClick={() => handleClickagain('israel')}>click again</button>
    </div>
  )
}

export default EventHandling    