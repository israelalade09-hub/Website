import React from 'react'

const Conditional = () => {
    const userLoggedIn = false;

    if (userLoggedIn) {
        return (
            <div>
                <p>Welcome back</p>
            </div>
        )
        
    }else if (userLoggedIn == false) { 
        return (
            <div>
                <p> Please log in </p>
            </div>
        )
    }
    
   
  
}

export default Conditional