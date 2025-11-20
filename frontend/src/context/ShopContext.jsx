import { createContext, useEffect, useState,} from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import backendUrl from '../config'

// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "$";
  const delivery_fee  = 10;  
  const [search , setSearch] = useState('')
  const [showSearch, setShowSearch] = useState(false) 
  const [cartItems , setCartItems] = useState({})
  const [products , setProducts] = useState([])
  const [token , setToken]= useState('')
  const navigate = useNavigate();   

  const addToCart = async (itemId, sizes) => {
  if (!sizes) {
    toast.error('Select Product Sizes');
    return;
  }
  let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
   if (cartData[itemId][sizes]){
      cartData[itemId][sizes] += 1
   }else{
    cartData[itemId][sizes]=1
   } 
   }else{
    cartData[itemId]={};
    cartData[itemId][sizes]=1
   }
   setCartItems(cartData)

   if (token) {
    try {
      await axios.post(backendUrl + '/api/cart/add',{itemId, sizes},{headers:{token}})
    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
   }
  }
  
const getCartCount = () => {
  let totalCount = 0;
  for (const productId in cartItems) {
    for (const sizes in cartItems[productId]) {
      totalCount += cartItems[productId][sizes] || 0;
    }
  }
  return totalCount;
};

const updateQuantity = async (itemId,sizes,quantity) =>{
   
  let cartData = structuredClone(cartItems);

  cartData[itemId][sizes] = quantity;
  
  setCartItems(cartData)

  if (token) {
    try {
       await axios.post(backendUrl + '/api/cart/update',{itemId, sizes, quantity},{headers:{token}})
      
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
}


const getCartAmount = () => {
  let totalAmount = 0;

  // Guard: ensure products exist
  if (!products || products.length === 0) return totalAmount;

  for (const productId in cartItems) {
    const itemInfo = products.find((p) => p._id === productId);

    // Skip if product not found
    if (!itemInfo) continue;

    const productSizes = cartItems[productId];

    // If this productId is not an object, skip
    if (!productSizes || typeof productSizes !== "object") continue;

    for (const size in productSizes) {
      const quantity = productSizes[size];
      if (quantity > 0) {
        totalAmount += (itemInfo.price || 0) * quantity;
      }
    }
  }

  return totalAmount;
};


const [loading, setLoading] = useState(true);

const getProductsData = async () => {
  try {
    const response = await axios.get(backendUrl + '/api/products/list');
    console.log("response",response.data);      
    if (response.data.success) {
      setProducts(response.data.data);
    } else {
      toast.error(response.data.message);
    }
  } catch (error) {
    toast.error(error.message);
  } finally {
    setLoading(false);
  }
};



const getUserCart = async (token) =>{
  try {
    const response = await axios.post(backendUrl + '/api/cart/get',{},{headers:{token}})
    if (response.data.success) {
      setCartItems(response.data.cartData)      
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message)
  }
}
console.log("✅ Backend URL loaded:", backendUrl);
useEffect(() => {
  getProductsData();
}, []);

useEffect(()=>{
  if (!token && localStorage.getItem('token')) {
    setToken(localStorage.getItem('token'))
   getUserCart(localStorage.getItem('token'))
  }
}, [token])

  const value = {
    products,
    currency,
    delivery_fee ,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    addToCart,
    cartItems,
    setCartItems,
    getUserCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    setProducts,
    loading,
    setLoading,
    token, 
    setToken
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}   {/* ✅ fixed typo */}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
