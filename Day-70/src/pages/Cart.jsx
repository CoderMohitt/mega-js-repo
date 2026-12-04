import React, { useEffect, useState } from "react";
import useCartStore from "../store/useCart";
import CartCard from "../components/CartCard";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const [total, setTotal] = useState(0)

  function calculateTotal() {
    let ans = cart.reduce((sum, item) => sum + item.price, 0)
    setTotal(ans)
  }

  useEffect(() => {
    calculateTotal()
  }, [])

  return (
    <div>
      <div className="flex justify-around flex-wrap">
        {cart.map((item) => (
          <CartCard title={item.title} price={item.price} image={item.image} />
        ))}
      </div>

      <button className="bg-yellow-500 px-5 p-1">
        <p>Checkout</p>
        <p>Rs. {total}</p>
      </button>
    </div>
  );
}

export default Cart;
