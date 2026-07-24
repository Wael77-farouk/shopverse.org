import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';

const Cart = () => {

    const { products, currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);

    const [cartData, setCartData] = useState([]);

    useEffect(() => {
        if (products && products.length > 0 && cartItems && typeof cartItems === 'object') {
            const tempData = [];
            
            for (const itemId in cartItems) {
                if (cartItems[itemId] > 0) {
                    tempData.push({
                        _id: itemId,
                        quantity: cartItems[itemId]
                    })
                }
            }
            
            setCartData(tempData);
        } else {
            if (cartItems !== null && cartItems !== undefined) {
                setCartData([]);
            }
        }
        
    }, [cartItems, products])

    if (!products || products.length === 0 || cartItems === null || cartItems === undefined) {
        return (
            <div className='border-t pt-14'>
                <div className='text-2xl mb-3'>
                    <Title text1={'YOUR'} text2={'CART'} />
                </div>
                <div className='text-center py-10'>
                    <p>Loading cart...</p>
                </div>
            </div>
        );
    }

    return (
        <div className='border-t pt-14'>
            <div className='text-2xl mb-3'>
                <Title text1={'YOUR'} text2={'CART'} />
            </div>

            <div>
                {
                    cartData.map((item, index) => {
                        const productData = products.find((product) => product._id === item._id);
                        
                        if (!productData) {
                            return null;
                        }

                        const hasOffer = productData.offerPrice && productData.offerPrice > 0 && productData.offerPrice < productData.price;
                        const displayPrice = hasOffer ? productData.offerPrice : productData.price;
                        
                        return (
                            <div key={index} className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                                <div className='flex items-start gap-6'>
                                    <img 
                                        className='w-16 sm:w-20' 
                                        src={productData.image?.[0] || '/placeholder-image.jpg'} 
                                        alt={productData.name || 'Product'} 
                                    />
                                    <div>
                                        <p className='text-xs sm:text-lg font-medium'>{productData.name}</p>
                                        <div className='flex items-center gap-2 mt-2 flex-wrap'>
                                            {hasOffer ? (
                                                <>
                                                    <p className='text-gray-400 line-through text-xs sm:text-sm'>{currency}{productData.price}</p>
                                                    <p className='text-red-600 font-medium'>{currency}{productData.offerPrice}</p>
                                                </>
                                            ) : (
                                                <p>{currency}{productData.price}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <input 
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (value === '' || value === '0') {
                                            updateQuantity(item._id, 0);
                                        } else {
                                            updateQuantity(item._id, Number(value));
                                        }
                                    }} 
                                    className='border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1' 
                                    type="number" 
                                    min={1} 
                                    value={item.quantity}
                                />
                                
                                <img 
                                    onClick={() => updateQuantity(item._id, 0)} 
                                    className='w-4 mr-4 sm:w-5 cursor-pointer' 
                                    src={assets.bin_icon} 
                                    alt="Delete" 
                                />
                            </div>
                        )
                    })
                }
            </div>

            {cartData.length === 0 && (
                <div className='text-center py-10'>
                    <p className='text-gray-500'>Your cart is empty</p>
                    <button 
                        onClick={() => navigate('/collection')} 
                        className='bg-black text-white text-sm mt-4 px-8 py-3'
                    >
                        CONTINUE SHOPPING
                    </button>
                </div>
            )}

            {cartData.length > 0 && (
                <div className='flex justify-end my-20'>
                    <div className='w-full sm:w-[450px]'>
                        <CartTotal />
                        <div className='w-full text-end'>
                            <button 
                                onClick={() => navigate('/place-order')} 
                                className='bg-black text-white text-sm my-8 px-8 py-3 hover:bg-gray-800 transition-colors'
                            >
                                PROCEED TO CHECKOUT
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Cart