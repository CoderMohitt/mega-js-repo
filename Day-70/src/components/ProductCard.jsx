import React from "react";
import useCartStore from "../store/useCart";

function ProductCard({ id, title, price, image }) {
  const addToCart = useCartStore((state) => state.addToCart)

  return (
    <div className="border w-fit p-2">
      <img src={image} alt="" width={300} />
      <div>{title}</div>
      <p>{price}</p>

      <button className="bg-blue-600 w-full text-white cursor-pointer"
      onClick={() => addToCart(id, title, price, image)}
      >Add to Cart</button>
    </div>
  );
}

export default ProductCard;

// <div> {title} </div>
// <p> {price} </p>
