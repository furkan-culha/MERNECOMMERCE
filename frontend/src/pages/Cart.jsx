import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {removeFromCart} from '../redux/cartSlice'


const Cart = () => {
  const {carts} = useSelector(state => state.cart);
  const dispatch = useDispatch();


  const deleteItem = (id) => {
    console.log(carts);
    dispatch(removeFromCart(id));
   
  };

  const calculateTotal = () => {
    return carts.reduce((total, item) => {
      return total + (item?.price * (item?.quantity || 1));
    }, 0);
  };

  return (
    <div className='h-screen'>
      {
        carts.length > 0 ? <div> 
          {
            carts?.map((cart,i) =>( 
          <div key={i} className='flex items-center justify-between border-b mb-2 py-2 px-4'>
              <img className='w-24 h-24 object-cover rounded' src={cart?.image?.url} alt="" />
      <div className='flex-1 ml-4'>
        {cart?.name}
      </div>      
      <div className='mr-4 font-bold'>
        {cart?.price} ₺
      </div>
      <div onClick={() => deleteItem(cart?.id)} className='px-4 py-2 rounded-md bg-red-500 text-white font-semibold hover:bg-red-600'>
         Sil
      </div>
          </div>
   
            ))
          }
          <div className='mt-4 px-4 py-4 bg-gray-100 rounded-md'>
            <div className='flex items-center justify-between text-xl font-bold'>
              <span>Toplam Fiyat:</span>
              <span>{calculateTotal().toFixed(2)} ₺</span>
            </div>
          </div>
        </div> :<div>
          <h1>Sepetiniz boş</h1>         
           </div>
      }
    </div>
  )
}

export default Cart