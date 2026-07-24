import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets'
import RelatedProducts from '../components/RelatedProducts';

// رقم واتساب الصيدلية (استبدله برقمك الحقيقي بصيغة دولية بدون + أو 00)
const PHARMACY_WHATSAPP_NUMBER = "201203965665";

const Product = () => {

    const {productId} = useParams();
    const {products, currency, addToCart} = useContext(ShopContext);
    const [productData, setProductData] = useState(false);
    const [image,setImage] = useState('')

    const fetchProductData = async () => {

        products.map((item) =>{
            if (item._id === productId) {
                setProductData(item)
                setImage(item.image[0])
            }
            return null;
        
          })

    }

useEffect(()=>{
  fetchProductData();
  
},[productId,products])

const hasOffer = productData && productData.offerPrice && productData.offerPrice > 0 && productData.offerPrice < productData.price;
const displayPrice = hasOffer ? productData.offerPrice : productData?.price;
const discountPercent = hasOffer ? Math.round(((productData.price - productData.offerPrice) / productData.price) * 100) : 0;

const handleConsultPharmacist = () => {
    const message = `مرحبًا، أريد استشارة عن المنتج التالي:\n\n💊 ${productData.name}\n💰 السعر: ${currency}${displayPrice}\n\nهل يمكنكم مساعدتي؟`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${PHARMACY_WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
}

return productData ?(

  <div className='border-t-2 pt-10 transition-opacity ease-in-out duration-500 opacity-100' >
  {/*------- Product Data--------*/}
  <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
  
  {/*------Product Images------*/}
  <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row '>
  <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
      {
        productData.image.map((item,index)=>(
          <img onClick={()=> setImage(item)} src={item} key={index} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' alt="" />
        ))
      }
      
   </div>
   <div className='w-full sm:w-[80%]'>
    <img className='w-full h-auto' src={image} alt="" />
   </div>
   </div> 
   {/*-----Product Info-------*/}
   <div className='flex-1'>
    <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
    <div className=' flex items-center gap-1 mt-2'>
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_icon} alt="" className="w-3 5" />
        <img src={assets.star_dull_icon} alt="" className="w-3 5" />
        <p className='pl-2'>(122)</p>
    </div>

    {/* ----- Price with Offer ----- */}
    <div className='flex items-center gap-3 mt-5 flex-wrap'>
        {hasOffer ? (
            <>
                <p className='text-xl text-gray-400 line-through'>{currency}{productData.price}</p>
                <p className='text-3xl font-medium text-red-600'>{currency}{productData.offerPrice}</p>
                <span className='bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded'>
                    خصم {discountPercent}%
                </span>
            </>
        ) : (
            <p className='text-3xl font-medium'>{currency}{productData.price}</p>
        )}
    </div>

     <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>

      {/* ----- Action Buttons ----- */}
      <div className='flex flex-col sm:flex-row gap-3 mt-8'>
        <button onClick={()=>addToCart(productData._id)} className='bg-black text-white px-8 py-3 active:bg-gray-700 flex-1' >
            ADD TO CART
        </button>

        <button 
            onClick={handleConsultPharmacist} 
            className='flex items-center justify-center gap-2 border-2 border-green-500 text-green-600 px-6 py-3 rounded-md hover:bg-green-50 transition-colors font-medium'
        >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className='w-5 h-5'>
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.82 12.04 21.82C17.5 21.82 21.95 17.37 21.95 11.91C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.82L4.43 19.65L5.27 16.61L5.08 16.29C4.24 14.98 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.32 4.53 17.87 6.08C19.42 7.63 20.28 9.7 20.28 11.91C20.27 16.46 16.57 20.15 12.04 20.15ZM16.56 13.99C16.32 13.87 15.14 13.29 14.92 13.21C14.7 13.13 14.54 13.09 14.38 13.33C14.22 13.57 13.76 14.11 13.62 14.27C13.48 14.43 13.34 14.45 13.1 14.33C12.86 14.21 12.09 13.95 11.18 13.14C10.47 12.51 9.99 11.73 9.85 11.49C9.71 11.25 9.83 11.12 9.95 11C10.06 10.89 10.19 10.71 10.31 10.57C10.43 10.43 10.47 10.33 10.55 10.17C10.63 10.01 10.59 9.87 10.53 9.75C10.47 9.63 9.99 8.45 9.79 7.97C9.59 7.5 9.39 7.56 9.24 7.55C9.1 7.55 8.94 7.55 8.78 7.55C8.62 7.55 8.36 7.61 8.14 7.85C7.92 8.09 7.3 8.67 7.3 9.85C7.3 11.03 8.16 12.17 8.28 12.33C8.4 12.49 9.98 14.94 12.4 15.99C12.98 16.24 13.43 16.39 13.78 16.5C14.36 16.68 14.89 16.66 15.31 16.6C15.78 16.53 16.75 16.01 16.95 15.44C17.15 14.87 17.15 14.38 17.09 14.28C17.03 14.18 16.87 14.11 16.63 13.99H16.56Z"/>
            </svg>
            استشر الصيدلي
        </button>
      </div>

      <hr className='mt-6 sm:w-4/5' />
      <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
      <p>✔ منتج أصلي 100% ومضمون.</p>
      <p>✔ الدفع عند الاستلام متاح لهذا المنتج.</p>
      <p>✔ سياسة استبدال واسترجاع سهلة خلال 7 أيام.</p>
      </div>
</div>
</div>

{/*----------Description & Review Section-----------*/}
<div className='mt-20'>
    <div className='flex'>
        <b className='border px-5 py-3 text-sm'>Description</b>
        <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
    </div>
    <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
        <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, and the global reach they offer.</p>
        <p>E-commerce websites typically display products or services along with detailed</p>
    </div>

{/*------display related Products------- */}

<RelatedProducts category={productData.category} subCategory={productData.subCategory} />



</div>
  </div>
) : <div className='opacity-0'></div>
}
export default Product