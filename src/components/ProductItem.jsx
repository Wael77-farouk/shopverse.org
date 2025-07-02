import React, { useContext } from 'react' 
import { ShopContext } from "../context/ShopContext"; 
import { Link } from 'react-router-dom'; 

const ProductItem = ({ id, image, name, price }) => { 
  const { currency } = useContext(ShopContext);

  return (
    <Link to={`/product/${id}`} className='text-gray-700 cursor-pointer'> 
      <div className='text-gray-700'>
        <div className='overflow-hidden'>
          <img className='hover:scale-110 transition ease-in-out' src={image[0]} alt="" />
        </div>
        <p className='pt-2 text-sm text-center'>{name}</p>
        <p className='text-center text-sm'>{currency} {price}</p>
      </div>
    </Link>
  )
}

export default ProductItem
