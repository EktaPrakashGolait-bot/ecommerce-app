import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import { cloudinary } from "./config/cloudinary.js"; // optional if needed directly
import uploads from './middelware/multer.js' 
import dotenv from "dotenv";
dotenv.config();

console.log('PORT:', process.env.PORT);

// App Config
const app = express();


// Connect DB + Cloudinary
connectDB();
connectCloudinary(); // ✅ call it

// Middlewares
app.use(cors());


// ⚠️ Do NOT parse JSON before file uploads
app.use(express.json());  // for normal JSON requests
app.use('/uploads', express.static('uploads')); // ✅ server uploaded images
app.use(express.urlencoded({ extended: true }));

// import Routes
import userRoutes from './routes/userRoutes.js'
import productRoutes from './routes/productRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import orderRoutes from './routes/orderRoutes.js'

// Routes
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes); 
app.use('/api/cart',cartRoutes);
app.use('/api/order', orderRoutes)

//TESTING API Endpoint 
app.get('/', (req, res) => {
  res.json({ message: '✅ e-Commerce API Gateway is running successfully' });
});

// Start Server
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`🚀 E-Commerce API Gateway running at http://localhost:${PORT}`)
});
