import React, {useContext} from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';

const CartTotal = () => {

    const {currency , delivery_fee ,getCartAmount } = useContext(ShopContext);

  return (
    <div className='w-full sm:w-2/3 p-4 rounderd-lg'>
       <div className='text-2xl mb-4'>
          <Title text1={'CART'} text2={'TOTAL⸺'}/>

       </div>
   
         <div className='space-y-2 text-sm'>

           {/* SubTotal */}
         <div className='flex justify-between items-center'>
              <span>SubTotal</span>
              <span>{currency} {getCartAmount()}.00 </span>

         </div>
        <hr />
        
        {/* Shipping */}
         <div className='flex justify-between items-center'>
              <span>Shipping Fee</span>
              <span>{currency} {getCartAmount() === 0 ? 0 : delivery_fee }</span>

         </div>
        <hr />

         {/* Total */}
         <div className='flex justify-between items-center font-semibold'>
              <span>Total</span>
              <span>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee  } </span>

         </div>
        

         </div>
      
    </div>
  )
}

export default CartTotal
