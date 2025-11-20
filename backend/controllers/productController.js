import {cloudinary } from "../config/cloudinary.js";
import productModel from "../models/productModel.js";
import fs from "fs";

// function for Add the product



export const addProduct = async (req, res) => {
  try {
    console.log("🧾 Incoming product data:", req.body);
    console.log("📸 Files:", req.files);

    // Validate fields
    const { name, description, price, category, subCategory, sizes, bestSeller } = req.body;

    if (!name || !price || !description) {
      return res.status(400).json({ success: false, message: "All required fields must be filled" });
    }

    // Parse sizes JSON if frontend sent it as string
    const sizeArray = typeof sizes === "string" ? JSON.parse(sizes) : sizes;

    // Upload image(s) to Cloudinary
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const upload = await cloudinary.uploader.upload(file.path, { folder: "products" });
        imageUrls.push(upload.secure_url);
        fs.unlinkSync(file.path); // delete local temp file
      }
    }

    // Save new product
    const product = await productModel.create({
      name,
      description,
      category,
      subCategory,
      price,
      sizes: sizeArray,
      bestSeller: bestSeller === "true" || bestSeller === true,
      images: imageUrls,
    });

    res.json({ success: true, message: "✅ Product added successfully!", product });
  } catch (error) {
    console.error("❌ Error in addProduct:", error);
    res.status(500).json({ success: false, message: "Server error while adding product", error: error.message });
  }
};

// export const addProduct = async (req, res) => {
//   try {
//     const { name, description, price, category, subCategory, bestSeller, sizes } = req.body;

//     const sizeArray = Array.isArray(sizes)
//       ? sizes
//       : sizes.split(",").map((s) => s.trim());

//     // store only filenames (e.g. "shirt1.jpg")
//     const imageNames = req.files.map((file) => file.path);
    
//     console.log("Files received:", req.files);
//     console.log("Body data:", req.body);
//     const product = new productModel({
//       name,
//       description,
//       price,
//       category,
//       subCategory,
//       bestSeller,
//       sizes: sizeArray,
//       images: +'upload'+imageNames , // ✅ only image names
//     });

//     await product.save();

//     res.status(201).json({
//       success: true,
//       message: "Product added successfully",
//       product,
//     });
//   } catch (error) {
//     console.error("Add Product Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error while adding product",
//       error: error.message,
//     });
//   }
// };


// function for single the product

export const singleProduct = async (req, res) => {
  try {
    const productId = req.params.id || req.body.productId;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      message: "✅ Product found successfully",
      data: product,
    });
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching product",
    });
  }
};



// Function for total or list product
export const listProduct = async (req,res) =>{
try {
    const products = await productModel.find();
    res.json({success:true,message:"🧾 list of product Data display successfully",data:products})
    

} catch (error) {
     console.log(error);
    res.status(500).json({ success: false, message: "Server error" });
    
}

}

// function for Update product
export const updateProduct = async (req, res) => {
  try {
    console.log("🟢 Incoming update request");
    console.log("➡️ Params:", req.params);
    console.log("➡️ Body:", req.body);
    console.log("➡️ Files:", Object.keys(req.files || {}));

    const productId = req.params.id || req.body.id;
    console.log("🆔 Product ID:", productId);

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required for update",
      });
    }

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const { name, description, price, category, subCategory, bestSeller, sizes,images } = req.body;
    const sizeString = Array.isArray(sizes) ? sizes.join(", ") : sizes;
    
    const updateData = {
      name,
      description,
      price,
      category,
      subCategory,
      bestSeller,
      sizes: sizeString,
      images:images
    };

    const uploadedImages = {};
    for (let i = 1; i <= 4; i++) {
      const imagesFile = req.files?.[`images${i}`]?.[0];
      if (imagesFile) {
        console.log(`☁️ Uploading image${i} to Cloudinary...`);
        const uploadResult = await cloudinary.uploader.upload(imagesFile.path, {
          folder: "ecommerce-app/products",
        });
        uploadedImages[`images${i}`] = uploadResult.secure_url;
      }
    }

    updateData.images = uploadedImages.images || product.images;
    // updateData.image2 = uploadedImages.image2 || product.image2;
    // updateData.image3 = uploadedImages.image3 || product.image3;
    // updateData.image4 = uploadedImages.image4 || product.image4;

    console.log("📦 Final updateData:", updateData);

    const updatedProduct = await productModel.findByIdAndUpdate(
      productId,
      updateData,
      { new: true }
    );

    console.log("✅ Updated product:", updatedProduct);

    res.json({
      success: true,
      message: "✅ Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    console.error("❌ Error updating product:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating product",
      error: error.message,
    });
  }
};


// function for remove product
export const removeProduct = async (req, res) => {
  try {
    const productId = req.params.id; // get ID from URL
    if (!productId)
      return res.status(400).json({ success: false, message: "Product ID required" });
    
   
    await productModel.findByIdAndDelete(productId);

    res.json({ success: true, message: "✅ Product removed successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};




