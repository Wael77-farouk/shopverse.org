import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const banners = [
  {
    id: 1,
    image: assets.root_img,
    link: '/collection',
  },
  {
    id: 2,
    image: assets.feel_img,
    link: '/collection',
  },
  {
    id: 3,
    image: assets.med_img,
    link: '/collection',
  },
  {
    id: 4,
    image: assets.lumina_img,
    link: '/collection',
  },
  {
    id: 5,
    image: assets.miss_img,
    link: '/collection',
  },
]

const Hero = () => {
  const [current, setCurrent] = useState(0)

  // تبديل أوتوماتيك كل 4 ثواني
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className='relative w-full overflow-hidden border border-gray-400'>
      <div
        className='flex transition-transform duration-700 ease-in-out'
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <Link to={banner.link} key={banner.id} className='w-full flex-shrink-0'>
            <img
              src={banner.image}
              alt='offer banner'
              className='w-full h-[260px] sm:h-[380px] md:h-[460px] object-cover'
            />
          </Link>
        ))}
      </div>

      {/* نقط التنقل تحت */}
      <div className='absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2'>
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              current === index ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default Hero