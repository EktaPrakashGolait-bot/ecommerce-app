
import React, { useState, useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title.jsx";
import assets from "../assets/assets.js";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  // ✅ Build cartData correctly
  useEffect(() => {
    if (products.length > 0 && cartItems && Object.keys(cartItems).length > 0) {
      const tempData = [];

      for (const productId in cartItems) {
        const sizes = cartItems[productId];
        for (const size in sizes) {
          const quantity = sizes[size];
          if (quantity > 0) {
            tempData.push({
              _id: productId,
              sizes: size,
              quantity,
            });
          }
        }
      }

      setCartData(tempData);
    } else {
      setCartData([]);
    }
  }, [cartItems, products]);

  return (
    <div className="border-t pt-14">
      <div className="text-3xl mb-3">
        <Title text1="Your" text2="CART ITEMS" />
      </div>

      {/* ✅ CART ITEMS LIST */}
      <div>
        {cartData.length === 0 ? (
          <p className="text-center text-gray-500 py-10">Your cart is empty 🛒</p>
        ) : (
          cartData.map((item) => {
            const product = products.find((p) => String(p._id) === String(item._id));

            if (!product) {
              console.warn("⚠️ Product not found for ID:", item._id);
              return null;
            }

            return (
              <div
                key={`${item._id}-${item.sizes}`}
                className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
              >
                <div className="flex items-start gap-6">
                  <img
                    className="w-16 sm:w-20"
                    src={product.images?.[0] || assets.placeholder_image}
                    alt={product.name || "Product"}
                  />
                  <div>
                    <p className="text-xs sm:text-lg font-medium">{product.name}</p>
                    <div className="flex items-center gap-5 mt-2">
                      <p>
                        {currency}
                        {product.price}
                      </p>
                      <p className="px-2 sm:px-2 sm:py-1 border border-slate-500">
                        {item.sizes}
                      </p>
                    </div>
                  </div>
                </div>

                <input
                  onChange={(e) =>
                    e.target.value === "" || e.target.value === "0"
                      ? null
                      : updateQuantity(item._id, item.sizes, Number(e.target.value))
                  }
                  className="border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1"
                  type="number"
                  min={1}
                  value={item.quantity}
                />

                <img
                  onClick={() => updateQuantity(item._id, item.sizes, 0)}
                  className="w-4 mr-4 sm:w-5 cursor-pointer"
                  src={assets.bin_icon}
                  alt="Remove item"
                />
              </div>
            );
          })
        )}
      </div>

      {/* ✅ TOTAL & CHECKOUT */}
      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <div className="w-full text-end">
            <button
              onClick={() => navigate("/Place-Order")}
              className="bg-gray-600 text-white text-sm my-8 px-7 py-3"
            >
              PROCEED TO PAYMENT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
