import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    if (products && products.length > 0) {
      setLatestProducts(products.slice(0,30));
    }
  },[products]);

  // 🚀 Only render if we have products
  // if (!latestProducts || latestProducts.length === 0) {
  //   return null; // No block rendered
  // }

  return (
    <div className="my-1">
      <div className='font-medium text-center md:text-base'>
      
        <Title text1={"LATEST"} text2={"COLLECTIONS—"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm text-gray-600">
          Amazon.in: Online Shopping India - Buy mobiles, laptops, cameras, books, watches, apparel, shoes and e-Gift Cards. Free Shipping & Cash on Delivery ...
        </p>
      </div>

      {/*Rendering Products */}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {latestProducts.map((item, index) => (
          <ProductItems
            key={index}
            id={item._id}
            name={item.name}
            price={item.price ?? "N/A"}
            // 👇 Since your products don’t have "images" yet, fallback to placeholder          
             images={item.images?item.images:"/placeholder.jpg"}
          />
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;
