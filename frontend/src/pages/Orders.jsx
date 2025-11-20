
// import React, { useContext, useState, useEffect } from "react";
// import { ShopContext } from "../context/ShopContext";
// import Title from "../components/Title";
// import axios from "axios";
// import backendUrl from "../config";

// const Orders = () => {
//   const { token, currency } = useContext(ShopContext);
//   const [orderData, setOrderData] = useState([]);

//   const loadOrderData = async () => {
//     try {
//       if (!token) return;

//       const response = await axios.post(
//         backendUrl + "/api/order/userorders",
//         {},
//         { headers: { token } }
//       );

//       if (response.data.success) {
//         setOrderData(response.data.orders);
//       } else {
//         console.log("❌ Error:", response.data.message);
//       }
//     } catch (error) {
//       console.log("❌ Axios Error:", error);
//     }
//   };

//   useEffect(() => {
//     loadOrderData();
//   }, [token]);

//   return (
//     <div className="border-t pt-16">
//       <div className="text-2xl mb-4">
//         <Title text1="Your" text2="Orders⸻" />
//       </div>

//       <div>
//         {orderData.length === 0 && (
//           <p className="text-gray-500 text-center">No orders yet 😅</p>
//         )}

//         {orderData.map((order, orderIndex) => (
//           <div key={orderIndex} className="mb-8 border rounded-lg p-4 shadow-sm">
//             <h2 className="text-lg font-semibold mb-2">
//               🧾 Order ID: {order._id}
//             </h2>
//             <p className="text-gray-600 mb-3">
//               Status: <strong>{order.status}</strong> | Date:{" "}
//               {new Date(order.date).toLocaleString()}
//             </p>

//             {order.items.map((item, index) => (
//               <div
//                 key={index}
//                 className="py-4 border-t border-b flex items-start gap-6 text-sm"
//               >
//                 <img
//                   className="w-16 sm:w-20 rounded"
//                   src={item.images[0]}
//                   alt={item.name}
//                 />
//                 <div>
//                   <p className="sm:text-base font-medium">{item.name}</p>
//                   <p>
//                     {currency}
//                     {item.price} × {item.quantity} = {currency}
//                     {item.price * item.quantity}
//                   </p>
//                 </div>
//               </div>
//             ))}

//             <div className="flex justify-between mt-4">
              
//               <button onClick={loadOrderData}button className="border px-4 py-2 text-sm hover:bg-green-900 hover:text-white font-medium rounded-sm">
//                 Track Order
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;

import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";
import backendUrl from "../config";
import { toast } from "react-toastify";

const Orders = () => {
  const { token, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);

  // ✅ Load user's orders
  const loadOrderData = async () => {
    try {
      if (!token) return;

      const response = await axios.post(
        backendUrl + "/api/order/userOrders",
        {},
        { headers: { token } }
      );

      if (response.data.success) {
        setOrderData(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log("❌ Fetch orders error:", error);
      toast.error("Failed to load orders.");
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="border-t pt-12 min-h-[80vh]">
      <div className="text-2xl mb-4 text-center">
        <Title text1="Your" text2="Orders⸻" />
      </div>

      {/* If no orders */}
      {orderData.length === 0 && (
        <p className="text-gray-500 text-center mt-8">
          You haven’t placed any orders yet 😅
        </p>
      )}

      {/* Order List */}
      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        {orderData.map((order, index) => (
          <div
            key={index}
            className="border rounded-lg shadow-sm p-5 bg-white hover:shadow-md transition"
          >
            {/* Order Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg text-gray-800">
                🧾 Order ID: {order._id}
              </h2>
              <p className="text-sm text-gray-600">
                {new Date(order.date).toLocaleDateString()}{" "}
                {new Date(order.date).toLocaleTimeString()}
              </p>
            </div>

            {/* Items Section */}
            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 border-t py-3 text-sm sm:text-base"
              >
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md border"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-gray-600">
                    Size: <span className="font-semibold">{item.sizes}</span>
                  </p>
                  <p className="text-gray-600">
                    Qty: <span className="font-semibold">{item.quantity}</span>
                  </p>
                </div>
                <div className="text-right font-medium text-gray-800">
                  {currency}
                  {item.price * item.quantity}
                </div>
              </div>
            ))}

            {/* Summary Section */}
            <div className="mt-4 border-t pt-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div className="text-sm text-gray-700 space-y-1">
                <p>
                  Payment Mode:{" "}
                  <span className="font-semibold text-gray-900">
                    {order.paymentMethod}
                  </span>
                </p>
                <p>
                  Status:{" "}
                  <span
                    className={`font-semibold ${
                      order.status === "Delivered"
                        ? "text-green-600"
                        : order.status === "Cancelled"
                        ? "text-red-600"
                        : "text-blue-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 mt-4 sm:mt-0">
                <p className="font-semibold text-gray-900 text-base">
                  Total: {currency}
                  {order.amount}
                </p>
                <button
                  className="border border-green-800 text-green-800 hover:bg-green-800 hover:text-white px-4 py-2 rounded-md text-sm transition"
                  onClick={() => toast.info(`Tracking ${order.status}... 🚚`)}
                >
                  Track Order
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;


