import express from 'express'

import { placeOrder,placeOrderRazorpay,placeOrderStripe,allOrders,userOrders,updateOrders, verifyStripe, verifyRazorpay } from '../controllers/orderController.js'
import adminAuth from '../middelware/adminAuth.js';
import authUser from '../middelware/auth.js';

const router = express.Router();

//Admin Features
router.post('/list', adminAuth ,allOrders)
router.post('/status', adminAuth  ,updateOrders)

//Payment Feature
router.post('/place',authUser,placeOrder)
router.post('/stripe',authUser,placeOrderStripe)
router.post('/razorpay',authUser,placeOrderRazorpay)

// User Feature
router.post('/userOrders',authUser,userOrders )

// verify Strip
router.post('/verifyStripe' , authUser, verifyStripe)

// verify Razorpay
router.post('/verifyRazorpay', authUser , verifyRazorpay)

export default router;  
