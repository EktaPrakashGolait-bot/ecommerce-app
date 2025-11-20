import axios from "axios";
import React, { useState } from "react";

import { toast } from "react-toastify";
import  backendUrl  from "../config";

const Login = ({setToken}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
      try {
      e.preventDefault();
      const response = await axios.post(backendUrl+ '/api/users/admin', {
        email,
        password,
      });
      //   console.log(response.data);
      if (response.data.success) {
        // ✅ Use the real JWT token, not "true"
        const token = response.data.token;
        setToken(token);
        localStorage.setItem("token", token);
        toast.success("Login successfully");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      toast.error("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full bg-gray-50">
      <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-center">
          AmaZone Admin Panel
        </h2>
        <hr className="mb-4" />
        <form onSubmit={onSubmitHandler}>
          <div className="mb-3">
            <p>Email Address</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none"
              type="email"
              placeholder="your@email.com"
              required
            />
          </div>
          <div className="mb-3">
            <p>Password</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="rounded-md w-full px-3 py-2 border border-gray-300 outline-none"
              type="password"
              placeholder="Enter Your Password"
              required
            />
          </div>
          <button
            className="mt-2 w-full py-2 px-3 rounded-md text-white bg-black hover:bg-gray-800 transition"
            type="submit"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

