import React from "react";
import { products } from "../data/data";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div>
      <div className="flex justify-around flex-wrap">
        {products.map((item) => (
          <ProductCard
            id={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
