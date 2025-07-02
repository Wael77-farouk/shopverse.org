import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem';

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [BestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    console.log("🟡 Received products:", products);

    if (!products || products.length === 0) {
      console.warn("❌ No products received from context.");
      return;
    }

    const bestProduct = products.filter((item) => {
      console.log("🔍 Checking:", {
        name: item.name,
        bestseller: item.bestseller,
      });
      return item.bestseller === true;
    });

    if (bestProduct.length === 0) {
      console.warn("⚠️ No products found with bestseller: true");
    } else {
      console.log("✅ Best seller products found:", bestProduct);
    }

    setBestSeller(bestProduct.slice(0, 5));
  }, [products]);

  return (
    <div className='my-10'>
      <div className='text-center text-3xl py-8'>
        <Title text1={'BEST'} text2={'SELLERS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-900'>
          Our most popular picks, loved by customers and trusted for quality.
        </p>
      </div>

      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {BestSeller.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            image={item.image1 || item.image}  // استخدم image1 لو الصورة من الباك إند جاية كده
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
