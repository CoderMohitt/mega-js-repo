import React from "react";

function ProductCard({ title, price, image }) {
  return (
    <div className="border w-fit">
      <img src={image} alt="" width={300} />
      <div>{title}</div>
      <p>{price}</p>
    </div>
  );
}

export default ProductCard;

// <div> {title} </div>
// <p> {price} </p>
