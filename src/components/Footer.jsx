import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
          <img src={assets.logo} className='mb-5 w-32' alt="" />
          <p className='w-full md:w-2/3 text-gray-900'>
            A pharmacist-curated selection of skincare, hair care, and body care 
            essentials. Every product is vetted for safety and efficacy, and every 
            routine is built around your actual skin type — not trends.
          </p>
        </div>
        <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex-col text-gray-900'> 
            <Link to={('/')}>Home</Link>
            <br/>
            <Link to={('/about')}>About Us</Link>
            <br/>
            <Link to={('/delivery')}>Delivery</Link>
            <br/>
            <Link to={('/policy')}>Privacy policy</Link>
          </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-900'>
                <li>+20 01203965665</li>
                <li>kerolesf@gmail.com</li>
                </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2025@ SHOPVERSE.com</p>
      </div>
    </div>
  )
}

export default Footer