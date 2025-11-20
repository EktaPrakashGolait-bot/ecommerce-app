import React from 'react'
import { useState } from 'react'
import axios from 'axios'
// ✅ Correct import
import backendUrl from '../config';
import { toast } from "react-toastify";

import { useEffect } from 'react'
import assets from '../assets/assets';
import { currency } from '../App';

const Orders = ({token}) => {  
 
  const [orders , setOrders] = useState([])

const fetchAllOrders = async () => {
  if (!token) return;

  try {
    const response = await axios.post(
      backendUrl+'/api/order/list',
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ Correct format
        },
      }
    );

    if (response.data.success) {
      setOrders(response.data.orders.reverse());
    } else {
      toast.error(response.data.message);
    }
  } catch (error) {
    console.log("❌ Fetch orders error:", error.response?.data || error.message);
    toast.error(error.message);
  }
};

const statusHandler = async(event,orderId)=>{
  try {
    const response = await axios.post(backendUrl+'/api/order/status',{orderId,status:event.target.value},{headers:{token}})
    if(response.data.success);{
      fetchAllOrders()
    }
    
  } catch (error) {
     console.log("❌ statusHandler error:", error.response?.data || error.message);
    toast.error(error.message);
  }

}
  useEffect(()=>{
   fetchAllOrders();
  },[token])

  return (
    <div>
    <h3>Order Page</h3>
    <div>{
      orders.map((order,index)=>(
        <div className='grid grid-col-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-black' key={index}>
          <img className='w-10' src={assets.parcel_icon} alt="" />
          <div>
          <div>
            {order.items.map((item,index)=>{
              if(index === order.items.length-1){
                return <p className='py-0.5' key={index}>{item.name} x {item.quantity} <span> {item.sizes} </span> </p>

              }else{
                return<p className='py-0.5' key={index}>{item.name} x {item.quantity} <span> {item.sizes} </span> ,</p>

              }
            })}
          </div>
          <p className='mt-3 mb-2 font-bold' >{order.address.firstName + "" + order.address.lastName}</p>
          <div>
            <p>{order.address.street + ","}</p>
            <p>{order.address.city + "," + order.address.city + "," + order.address.country + "," + order.address.pincode + ","}</p>
          </div>
          <p>{order.address.phone}</p>
        </div>
        <div>
          <p className='text-sm sm:text-[15px]' >Items:{order.items.length} </p>
          <p className='mt-3' >Method:{order.paymentMethod} </p>
          <p>Payment:{order.payment? 'Done' : 'Pending' } </p>
          <p>Date:{new Date(order.date).toLocaleDateString()} </p>
        </div>
        <p className='text-sm sm:text-[25px]' >{currency}{order.amount}</p>
        <select onChange={(event)=>statusHandler(event,order._id)} value={order.status} className='p-2 font-semibold' >
          <option value="Order Placed">Order Placed</option>
          <option value="Packing">Packing</option>
          <option value="Shipped">Shipped</option>
          <option value="Out for Delivery">Out for Delivery</option>
          <option value="Delivered">Delivered</option>
        </select>
        </div>
      ))}
      </div>
      
    </div>
  )
}

export default Orders
