// Add product route
import express from "express";
import multer from "multer";
import upload from "../middelware/multer.js";
import { addProduct,listProduct,removeProduct,singleProduct,updateProduct} from "../controllers/productController.js";
import adminAuth from "../middelware/adminAuth.js";

const router = express.Router();

// Add product route

router.post("/add", upload.array("images", 10), addProduct);
router.get('/single/:id',singleProduct);
router.delete('/remove/:id',adminAuth,removeProduct);
router.get('/list',listProduct);

// ✅ Correct route with multer middleware
router.put(
  "/update/:id",
  upload.fields([
    { name: "images"},
    { name: "images"},
    { name: "images"},
    { name: "images"},
  ]),
  updateProduct
);


export default router;

