import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [BestSeller, setBestSeller] = useState([]);

 useEffect(() => {
  const bestProducts = products.filter((item) => item.bestSeller);
  console.log("Filtered best sellers:", bestProducts); // ✅ add this
  setBestSeller(bestProducts.slice(0,10));
}, [products]);

  return (
    <div className="my-1">
      <div className="font-medium text-center md:text-base">
        <div className="text-center py-8 text-3xl">
          <Title text1={"BEST"} text2={"SELLERS—"} />
          <p className="w-3/4 m-auto text-xs sm:text-sm text-gray-600">
            Free shipping on millions of items.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
          {BestSeller.map((item,index) => (
            <ProductItems
              key={index}
              id={item._id}
              name={item.name}
              images={item.images?item.images:"/placeholder.jpg"}
              price={item.price ?? "N/A"}             
           />
          ))}
          
        </div>
      </div>
    </div>
  );
};

export default BestSeller;

