import React from 'react'
import { Link } from 'react-router'
import useCartStore from '../store/useCart'

function Navbar() {
  const cart = useCartStore((state) => state.cart)

  console.log(cart)
  return (
    <div className='flex gap-5'>
        <Link to={"/"}>Home</Link>
        <Link to={"/cart"}>Cart</Link>
        <div>cart {cart.length}</div>
    </div>
  )
}

export default Navbar