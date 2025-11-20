import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItems = ({ id, name, price, images }) => {
  const { currency } = useContext(ShopContext);
  if (!id || !name) {
    return null; // 🚀 Don’t render empty box
  }
  console.log("Products:", { id, images, price, name });
  
  return (    
    <Link className="text-gray-700 cursor-pointer block" to={`/products/${id}`}>
      <div className="overflow-hidden">
        <img
          className="hover:scale-150  w-full h-64 object-cover"
          src={images}
          alt={name}
        />
      </div>
      <p className="pt-3 text-sm">{name} </p>
      <p className="text-sm font-medium">
        {currency}
        {price}
      </p>
    </Link>
  );
};

export default ProductItems;

