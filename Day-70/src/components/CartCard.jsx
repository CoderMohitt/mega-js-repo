import React from 'react'

function CartCard({title, price, image}) {
  return (
    <div className='border p-2'>
        <img src={image} alt="" width={350} />
        <p>Rs. {price}</p>
        <p>{title}</p>
    </div>
  )
}

export default CartCard