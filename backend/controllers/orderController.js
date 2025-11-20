
import { mergeOrderItems } from "../utils/mergeOrderItems.js";
import orderModels from "../models/orderModels.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe'
import razorpay from 'razorpay';
import dotenv from "dotenv";
dotenv.config();

// global varibales
const currency = 'inr';
const deliveryCharge = 100

// gateway initialize
const stripe = new Stripe (process.env.STRIPE_SECRET_KEY)

const razorpayInstance = new razorpay ({
  key_id:process.env.RAZORPAY_KEY_ID,
  key_secret:process.env.RAZORPAY_SECRET_KEY
})

// Placing orders using COD method
export const placeOrder = async (req, res) =>{
    try {
        const{ userId , items,amount,address,paymentMethod } = req.body;
          const mergedItems = mergeOrderItems(items);
        const orderData = {
            userId,
            items:mergedItems,
            amount,
            address,
            paymentMethod:'COD',
            payment:false,
            date:Date.now()
        }

        const newOrder = new orderModels(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success:true ,message:"Order Placed"})
         console.log("🧾 Order Received:", req.body);
    } catch (error) {
        console.log(error);
        res.json({success:false ,message:error.message})
    }

}

// Placing orders using Stripe method
export const placeOrderStripe = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;

      const mergedItems = mergeOrderItems(items);
    // ✅ Prepare order data
    const orderData = {
      userId,
      items:mergedItems,
      amount,
      address,
      paymentMethod: 'Stripe',
      payment: false,
      date: Date.now(),
    };

    // ✅ Save order in DB
    const newOrder = new orderModels(orderData);
    await newOrder.save();

    // ✅ Stripe Line Items
    const line_items = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    // ✅ Add Delivery Charges

    line_items.push({
      price_data: {
        currency: currency,
        product_data: { name:"Delivery Charges" },
        unit_amount: deliveryCharge * 100,
      },
      quantity: 1,
    });

    // ✅ Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      success_url:`${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url:`${origin}/verify?success=false&orderId=${newOrder._id}`,
      line_items,
      mode:'payment'
    });

    res.json({ success: true, session_url:session.url });
  } catch (error) {
    console.log("❌ Stripe order error:", error);
    res.json({ success: false, message: error.message });
  }
};

// verify Stripe

export const verifyStripe = async (req,res)=>{
 const {orderId , userId , success} = req.body;
    
try {
    if (success === "true") {
      await orderModels.findByIdAndUpdate(orderId, {payment:true});
      await orderModels.findByIdAndUpdate(userId, {cartData:{}});
      res.json({success:true})
    }else{
       await orderModels.findByIdAndDelete(orderId); 
       res.json({success:false})
    }
    
} catch (error) {
    console.log("❌ verify Stripe error:", error);
    res.json({ success: false, message: error.message });
}
}

// Placing orders using Razorpay method
export const placeOrderRazorpay = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const mergedItems = mergeOrderItems(items);
    const orderData = {
      userId,
      items: mergedItems,
      amount,
      address,
      paymentMethod: "Razorpay",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModels(orderData);
    await newOrder.save();

    const options = {
      amount:amount*100,
      currency:currency.toUpperCase(),
      receipt:newOrder._id.toString()
    }
   
    await razorpayInstance.orders.create(options,(error,order) =>{
      if (error) {
        console.log(error);
        return res.json({success:false, message:"somthink want wrong"})        
      }
      res.json({success:true,order})
    })
    res.json({ success: true, message: "Razorpay order placed", orderId: newOrder._id });
  } catch (error) {
    console.log("❌ Razorpay Order Error:", error);
    res.json({ success: false, message: error.message });
  }
};

export const verifyRazorpay = async (req,res) =>{
  try {
    const {userId , razorpay_order_id} = req.body;
    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
    if (orderInfo.status === 'paid') {
      await orderModels.findByIdAndUpdate(orderInfo.receipt,{payment:true});
      await userModel.findByIdAndUpdate(userId,{cartData:{}})
      // await axios.put(`http://localhost:7001/api/users/clear-cart`, { userId });


      res.json({success: true ,message:"Payment Successful"})
    }else{
      res.json({success:false , message:"Payment Failed"})
    }
    
  } catch (error) {
     console.log("❌ VerifyRazorpay Order Error:", error);
    res.json({ success: false, message: error.message });
  }
}
 

// All orders data for admin panel
export const allOrders = async (req, res) =>{
   try {
    const orders = await orderModels.find({})
    res.json({success:true,orders})
   } catch (error) {
    console.log("❌ AllOrders Error:", error);
        res.json({success:false ,message:error.message})
   } 
}


// User order data for frontend
export const userOrders = async (req, res) =>{
    try {
        const {userId} = req.body;
        const orders = await orderModels.find({userId})
         res.json({success:true,orders})
        console.log("🧾 Orders for user:", userId);
    } catch (error) {
        console.log("❌ userOrders Error:", error);
        res.json({success:false ,message:error.message})
    }  
}


// Update order status from admin 
export const updateOrders = async (req, res) =>{
    try {
        const {orderId,status} =req.body;
        await orderModels.findByIdAndUpdate(orderId,{status})
        res.json({success:true,message:"status updated successfully"})
        
    } catch (error) {
         console.log("❌ UpdateOrders Error:", error);
        res.json({success:false ,message:error.message})
    }
}