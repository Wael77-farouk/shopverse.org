import React, { useContext } from 'react' 
import { ShopContext } from "../context/ShopContext"; 
import { Link } from 'react-router-dom'; 

const ProductItem = ({ id, image, name, price }) => { 
  const { currency } = useContext(ShopContext);

  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer group'> 
      <div className='text-gray-700 flex flex-col h-full'>
        <div className='overflow-hidden bg-gray-100 rounded-md aspect-square flex items-center justify-center border border-gray-100'>
          <img 
            className='w-full h-full object-contain p-2 group-hover:scale-105 transition ease-in-out duration-300' 
            src={image[0]} 
            alt={name} 
          />
        </div>
        <p className='pt-3 text-sm text-center line-clamp-2 min-h-[2.5rem] leading-5'>{name}</p>
        <p className='text-center text-sm font-medium mt-1'>{currency} {price}</p>
      </div>
    </Link>
  )
}

export default ProductItem