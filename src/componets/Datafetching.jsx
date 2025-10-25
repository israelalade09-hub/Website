import React, { use } from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { SquareLoader } from 'react-spinners';
import { useFetch } from '../Hooks/UseFetch'; 

const url =  "https://jsonplaceholder.typicode.com/users";

const Datafetching = () => {
//   const [users, setUsers] = useState([]);
// const [loading, setLoading] = useState(true);




//   useEffect(() => {
//     const getusers = async () => {
//     try {
//       const response = await fetch(url);
//       const data = await response.json();
//       console.log(data);  
//       setUsers(data);
      
//     } catch (error) {
//       console.log(error);
      
//     }  
//     };
//     getusers();
    

//   }, []);
const {data: users, loading} = useFetch(url);

  if(loading){
    return < div className='flex justify-center items-center h-screen text-4xl text-green-700'>

      Loading...<SquareLoader size={100} color='green' />
      </div>
  }
  return (
    <div className=' my-10 shadow-2xl p-4 grid gap-4 overflow-y-scroll'>
      <h1 className='text-4xl grid '>litst of users</h1>
      {
        users.map((user)=>{
          return(
            <div key={user.id}>
              <h2 className='text-2xl'>{user.name}</h2>
              <p className='text-3xl'>{user.email}</p>

            </div>
          )
        })
      }
    </div>
  )
}

export default Datafetching