
// routes/userRoutes.js
import express from "express";
import { registerUser, loginUser, adminLogin } from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/admin", adminLogin);

router.put("/clear-cart", async (req, res) => {
  try {
    const { userId } = req.body;
    await userModel.findByIdAndUpdate(userId, { cartData: {} });
    res.json({ success: true });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});


export default router;   // ✅ ESM default export
