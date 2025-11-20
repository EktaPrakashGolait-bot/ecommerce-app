import React, { useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";
import backendUrl from "../config";
import { toast } from "react-toastify";

const Verify = () => {
  const navigate = useNavigate(); // ✅ Correct way
  const { token, setCartItems } = useContext(ShopContext); // ✅ useContext, not useState
  const [searchParams] = useSearchParams();

  const success = searchParams.get("success"); // ✅ must be string in quotes
  const orderId = searchParams.get("orderId");

  const verifyPayment = async () => {
    try {
      if (!token) return;

      const response = await axios.post(
        `${backendUrl}/api/order/verifyStripe`,
        { success, orderId },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success("✅ Payment successful!");
        setCartItems({}); // ✅ clear cart in frontend
        localStorage.removeItem("cartItems"); // ✅ optional clear storage
        navigate("/orders");
      } else {
        toast.error("❌ Payment verification failed");
        navigate("/cart");
      }
    } catch (error) {
      console.error("❌ Verify Error:", error);
      toast.error(error.message || "Something went wrong");
      navigate("/cart");
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token]); // ✅ trigger after token available

  return (
    <div className="min-h-[80vh] flex justify-center items-center">
      <h3>Verifying payment, please wait...</h3>
    </div>
  );
};

export default Verify;
