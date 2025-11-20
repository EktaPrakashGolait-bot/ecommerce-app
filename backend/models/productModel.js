

import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  subCategory: { type: String, required: true },
  bestSeller: { type: Boolean, default: false },
  date: { type: Date, default: Date.now },
  sizes: { type: [String], required: true }, // array of sizes
  images:{ type: [String],    
   required: true}
});

const productModel = mongoose.model("Product", productSchema);
export default productModel;
