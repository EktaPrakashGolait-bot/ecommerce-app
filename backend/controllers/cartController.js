import userModel from '../models/userModel.js'
// Add products to user cart
export const addToCart = async (req, res) => {
  try {
    const { userId, itemId, sizes } = req.body
    const userData = await userModel.findById(userId);
    let cartData = await userData.cartData;
    if (cartData[itemId]) {
      if (cartData[itemId][sizes]) {
        cartData[itemId][sizes] += 1;
      } else {
        cartData[itemId][sizes] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][sizes] = 1;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });
    return res.status(200).json({ success: true, message: "Added to Cart" });
  } catch (error) {
    console.log(error);
   return res.status(500).json({ success: false, message: error.message });
  }
};

// Update user cart
export const updateCart = async (req, res) => {
  try {
    const { userId, itemId, sizes, quantity } = req.body;
    const userData = await userModel.findById(userId);
    let cartData = await userData.cartData;
    
    cartData[itemId][sizes] = quantity;

    await userModel.findByIdAndUpdate(userId, { cartData });
   return res.status(200).json({ success: true, message: "Cart Updated" });
  } catch (error) {
    console.log(error);
   return res.status(500).json({ success: false, message: error.message });
  }
};


// Get user cart
export const getUserCart = async (req, res) => {
 try {
  const { userId } = req.body;
  
  const userData = await userModel.findById(userId);
  let cartData = await userData.cartData;
  
  return res.status(200).json({ success:true,cartData });

} catch (error) {
  console.log(error);
  return res.status(500).json({ success: false, message:error.message });
}
};
