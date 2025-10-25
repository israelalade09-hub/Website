import React from 'react'

const Cartoption = () => {
    const Cart = ["pies,pies,hook,lines,cookies,cookies"];
  
    if (Cart == [""]) {
        return (
            <>
            <div>
                <p>Your cart is empty</p>
            </div>
            </>
        )

    } else {
        return (    
            Cart.map(item => <p key={item}>{item}</p>)
        )
        
    }
  
}

export default Cartoption